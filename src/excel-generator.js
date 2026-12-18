import ExcelJS from "exceljs/dist/exceljs.min.js";
import {
	INVENTORY_TABLES,
	countWrappedLines,
	linenMovementDayGrid,
	qcDayGrid,
	measureTextWidth,
	NOT_AVAILABLE,
	textOrNotAvailable,
	createCollectionOrderData,
	createDailyReportData,
	createDeliveryOrderData,
	createNonMovementReportData,
	createQcReportData,
	createRewashReportData,
	createSummaryReportData,
	createWeightSummaryReportData,
} from "./pdf-generator";

// ---- report text, colours, formatters, row builders ----

// Text printed on the reports
const REPORT_TEXT = {
	deliveryOrder: {
		title: "Delivery Order",
		billTo: "BILL TO",
		deliverTo: "DELIVER TO",
		attention: "Attention to:",
		itemsHeading: "DELIVERED ITEMS",
		itemHeaders: ["No.", "Item", "Department", "Quantity", "Unit"],
		totalQuantity: "Total Quantity",
		noItems: "No items provided.",
		notice:
			"Goods should be examined at the time of delivery. Any claims/complaints must notify us within 7 days from the delivery date, otherwise such claims shall not be entertained.",
		trolleyQuantity: "Trolley/Canvas Qty:",
		trolleyIds: "Trolley/Canvas IDs:",
		receivedBy: "Received By:",
		name: "NAME:",
		date: "DATE:",
		time: "TIME:",
		chop: "Please Chop, Sign, Write Name",
	},
	billing: {
		headers: ["No", "Description", "Servicing", "Unit", "Unit Price\n(RM)"],
		deliveredQuantity: "Delivered Quantity (Including rewash)",
		totalHeaders: ["Total Qty", "Billable Qty", "Total Value (RM)"],
		totalPieces: "Total Pcs Per Day",
		totalValue: "Total Value Per Day",
		subtotal: "Subtotal W Tax",
		noItems: "No monthly bill items provided.",
	},
	daily: {
		headers: ["Department", "Linen Type", "Collected", "Delivered", "Stock Level", "Par Level"],
		noItems: "No items provided.",
	},
	nonMovement: {
		item: "Item",
		daysSinceLastSeen: "No. of Days Since Last Seen",
		agingHeaders: ["31 - 60", "> 60"],
		total: "Total",
		noItems: "No items provided.",
	},
	serviceSummary: {
		title: "Linen Delivery Order",
		headers: ["D.O Date", "D.O. Number", "Customer", "Quantity", "Trolley Qty", "Weight", "Delivered Date", "Department", "Driver"],
		noOrders: "No linen delivery orders provided.",
	},
	movementSummary: {
		summary: "Summary",
		orders: "Orders",
		items: "Items",
		rewashItems: "Rewash Items",
		hotel: "Hotel:",
		summaryHeaders: ["Total Orders", "Total Quantity"],
		orderHeaders: ["Order No.", "Quantity"],
		lineHeaders: ["Description", "Department", "Quantity"],
		noOrders: "No orders.",
		noItems: "No items.",
		noRewashItems: "No rewash items.",
	},
	weightSummary: {
		headers: ["D.O. Date", "D.O. Number", "Customer", "Delivered By", "P.L. Number", "Trolley", "Weight (inc. Trolley)", "Weight (kg)"],
		noDeliveries: "No deliveries in this period.",
	},
	collectionOrder: {
		summary: "Summary",
		items: "Items",
		rewashItems: "Rewash Items",
		summaryHeaders: ["Created Date", "Created By", "Quantity"],
		itemHeaders: ["Item", "Department", "Quantity", "Remarks"],
		noItems: "No items.",
		signature: "Signature",
	},
};

// ---- values ----

const asArray = (value) => (Array.isArray(value) ? value : []);
const toNumber = (value) => {
	const number = Number(value);
	return Number.isFinite(number) ? number : 0;
};
const roundToTwoDecimals = (value) => Math.round((toNumber(value) + Number.EPSILON) * 100) / 100;
const hasValue = (value) => value != null && value !== "";
const toNullableNumber = (value) => (hasValue(value) ? toNumber(value) : null);
const numberOrNotAvailable = (value) => (hasValue(value) ? formatNumber(value) : NOT_AVAILABLE);

// ---- formats ----

const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const formatNumber = (value, options = {}) =>
	new Intl.NumberFormat("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 2, ...options }).format(toNumber(value));
const formatInteger = (value) => formatNumber(value, { maximumFractionDigits: 0 });
const formatMoney = (value) =>
	formatNumber(roundToTwoDecimals(value), { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const formatOrNotAvailable = (value, format) => (value === null ? NOT_AVAILABLE : format(value));
const formatMoneyOrNotAvailable = (value) => (value === null ? NOT_AVAILABLE : value === 0 ? "-" : formatMoney(value));

const toDate = (value) => {
	if (!hasValue(value)) return null;
	if (value instanceof Date) return Number.isNaN(value.getTime()) ? null : value;
	const isoMatch = typeof value === "string" && /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
	const date = isoMatch
		? new Date(Number(isoMatch[1]), Number(isoMatch[2]) - 1, Number(isoMatch[3]))
		: new Date(value);
	return Number.isNaN(date.getTime()) ? null : date;
};
const padTwoDigits = (number) => String(number).padStart(2, "0");
const formatLongDate = (value) => {
	const date = toDate(value);
	return date ? new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", year: "numeric" }).format(date) : NOT_AVAILABLE;
};
const formatDayMonthYear = (value) => {
	const date = toDate(value);
	return date ? `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}` : NOT_AVAILABLE;
};
const formatDayMonth = (value) => {
	const date = toDate(value);
	return date ? `${padTwoDigits(date.getDate())}-${MONTH_NAMES[date.getMonth()]}` : NOT_AVAILABLE;
};
const formatSlashDate = (value) => {
	const date = toDate(value);
	return date ? `${padTwoDigits(date.getDate())}/${padTwoDigits(date.getMonth() + 1)}/${date.getFullYear()}` : NOT_AVAILABLE;
};
const formatSlashDateTime = (value) => {
	const date = toDate(value);
	return date ? `${formatSlashDate(date)} ${padTwoDigits(date.getHours())}:${padTwoDigits(date.getMinutes())}` : NOT_AVAILABLE;
};
const formatWordDate = (date) => (date ? `${date.getDate()} ${MONTH_NAMES[date.getMonth()]} ${date.getFullYear()}` : NOT_AVAILABLE);
const formatLocaleStamp = (value) => {
	const date = toDate(value);
	return date ? date.toLocaleString("en-GB") : NOT_AVAILABLE;
};
const formatDateTime = (value) => {
	const date = toDate(value);
	if (!date) return NOT_AVAILABLE;
	const time = date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", second: "2-digit", hour12: true });
	return `${formatDayMonthYear(date)} ${time}`;
};

// ---- normalisers ----

function normalizeDeliveryOrder(data = {}) {
	const items = asArray(data.items).map((item = {}) => ({
		name: textOrNotAvailable(item.name),
		department: textOrNotAvailable(item.department),
		quantity: toNumber(item.quantity),
		unit: textOrNotAvailable(item.unit),
	}));
	const company = { name: textOrNotAvailable(data.company?.name), address: textOrNotAvailable(data.company?.address) };
	// Bill To shows the address only, the user keys the customer name into the address
	const customer = { address: textOrNotAvailable(data.customer?.address) };
	const deliverTo = {
		name: textOrNotAvailable(data.deliverTo?.name),
		address: textOrNotAvailable(data.deliverTo?.address),
	};
	const totals = data.totals ?? {};
	const trolleyQuantity = data.trolleyQty;
	const trolleyIds = data.trolleyIds ?? "";
	return {
		company,
		customer,
		deliverTo,
		items,
		doNumber: textOrNotAvailable(data.doNumber),
		driver: textOrNotAvailable(data.driver),
		servicing: textOrNotAvailable(data.servicing),
		date: data.date,
		totalQuantity: totals.totalQuantity,
		quantityUnit: totals.totalQuantityUnit ?? data.totalQuantityUnit ?? "pcs",
		totalWeight: totals.totalWeight ?? data.totalWeight,
		weightUnit: totals.totalWeightUnit ?? data.totalWeightUnit ?? "kg",
		trolleyQuantity,
		trolleyIds,
		hasTrolley: Boolean(toNumber(trolleyQuantity) > 0 || trolleyIds),
	};
}

function normalizeBilling(data = {}) {
	const period = data.period ?? data.dateRange ?? {};
	const periodDate = toDate(period.month) ?? toDate(period.from) ?? toDate(period.to);
	const monthRange = periodDate
		? {
				from: new Date(periodDate.getFullYear(), periodDate.getMonth(), 1),
				to: new Date(periodDate.getFullYear(), periodDate.getMonth() + 1, 0),
			}
		: { from: null, to: null };
	const deliveries = asArray(data.deliveries ?? data.days)
		.map((delivery) => ({
			date: toDate(delivery.date ?? delivery.deliveryDate),
			doNumber: textOrNotAvailable(delivery.doNumber),
		}))
		.filter((delivery) => delivery.date)
		.sort((first, second) => first.date - second.date);
	if (!deliveries.length) deliveries.push({ date: monthRange.from, doNumber: NOT_AVAILABLE });
	const deliveryCount = deliveries.length;

	const rawTaxRate = toNumber(data.taxRate ?? data.sstRate);
	const taxRate = rawTaxRate ? (rawTaxRate > 1 ? rawTaxRate / 100 : rawTaxRate) : 0.08;

	const items = asArray(data.items).map((item, index) => ({
		no: item.no ?? index + 1,
		description: textOrNotAvailable(item.description),
		servicing: textOrNotAvailable(item.servicing),
		unit: textOrNotAvailable(item.unit),
		unitPrice: toNumber(item.unitPrice),
		quantities: Array.from({ length: deliveryCount }, (_, dayIndex) => toNumber(asArray(item.quantities)[dayIndex])),
		totalQuantity: toNumber(item.totalQty),
		billableQuantity: toNumber(item.billableQty),
		totalValue: roundToTwoDecimals(item.totalValue ?? 0),
	}));

	const overrides = data.summary ?? data.summaryOverrides;
	const perDay = (values, convert) =>
		Array.from({ length: deliveryCount }, (_, dayIndex) =>
			Array.isArray(values) && dayIndex < values.length ? convert(values[dayIndex]) : 0,
		);
	return {
		reportTitle: data.reportTitle ?? "Billing Report",
		hotelName: textOrNotAvailable(data.hotelName),
		department: textOrNotAvailable(data.department),
		monthRange,
		deliveries,
		deliveryCount,
		taxLabel: data.taxLabel ?? `SST ${formatNumber(taxRate * 100)}%`,
		items,
		summary: {
			totalQuantityPerDay: perDay(overrides?.totalQtyPerDay, toNumber),
			totalValuePerDay: perDay(overrides?.totalValuePerDay, roundToTwoDecimals),
			taxPerDay: perDay(overrides?.taxPerDay, roundToTwoDecimals),
			subtotalPerDay: perDay(overrides?.subtotalPerDay, roundToTwoDecimals),
			totalQuantity: toNumber(overrides?.totalQty),
			billableQuantity: toNumber(overrides?.billableQty),
			totalValue: roundToTwoDecimals(overrides?.totalValue ?? 0),
			taxTotal: roundToTwoDecimals(overrides?.taxTotal ?? 0),
			subtotalTotal: roundToTwoDecimals(overrides?.subtotalTotal ?? 0),
		},
		generatedOn: data.generatedOn,
	};
}

function normalizeDaily(data = {}) {
	return {
		reportTitle: data.reportTitle ?? "Daily Summary",
		hotelName: textOrNotAvailable(data.hotelName),
		date: data.date,
		generatedOn: data.generatedOn,
		items: asArray(data.Items).map((item) => ({
			linenType: textOrNotAvailable(item.linenType),
			department: textOrNotAvailable(item.department),
			linenIn: item.LinenIn,
			linenOut: item.LinenOut,
			stock: item.Stock,
			par: item.PAR,
		})),
	};
}

function normalizeNonMovement(data = {}) {
	return {
		reportTitle: data.reportTitle ?? "Inventory Aging Report",
		hotelName: textOrNotAvailable(data.hotelName),
		generatedOn: data.generatedOn,
		items: asArray(data.items).map((item) => ({
			customer: textOrNotAvailable(item.customer),
			item: textOrNotAvailable(item.item),
			days31to60: item.days31to60,
			days60plus: item.days60plus,
			total: item.total,
		})),
	};
}

// Nothing to map, the raw value is used
function normalizeServiceSummary(data) {
	const record = data ?? {};
	return {
		hotelName: textOrNotAvailable(record.hotelName),
		from: textOrNotAvailable(record.from),
		to: textOrNotAvailable(record.to),
		generatedOn: record.generatedOn,
		orders: asArray(record.orders),
	};
}

const MOVEMENT_TOTAL_KEYS = [
	"totalOrders",
	"totalQty",
	"totalValue",
	"ordersTotalQty",
	"ordersTotalValue",
	"itemsTotalQty",
	"itemsTotalValue",
	"rewashTotalQty",
	"rewashTotalValue",
];

function normalizeMovementSummary(data = {}) {
	const normalizeLine = (item) => ({
		description: textOrNotAvailable(item.description),
		department: textOrNotAvailable(item.department),
		quantity: toNumber(item.quantity),
		unitPrice: toNullableNumber(item.unitPrice),
		totalValue: hasValue(item.totalValue) ? roundToTwoDecimals(item.totalValue) : null,
	});
	const rawTotals = data.totals ?? {};
	return {
		reportTitle: data.reportTitle ?? "Daily Linen Delivery Report",
		hotelName: textOrNotAvailable(data.hotelName),
		currency: data.currencySymbol ?? "$",
		reportDate: toDate(data.date),
		generatedOn: data.generatedOn,
		orders: asArray(data.orders).map((order) => ({
			doNumber: textOrNotAvailable(order.doNumber),
			quantity: toNumber(order.quantity),
			totalValue: roundToTwoDecimals(order.totalValue),
		})),
		items: asArray(data.items).map(normalizeLine),
		rewashItems: asArray(data.rewashItems).map(normalizeLine),
		totals: Object.fromEntries(MOVEMENT_TOTAL_KEYS.map((key) => [key, toNullableNumber(rawTotals[key])])),
	};
}

function normalizeWeightSummary(data = {}) {
	const items = asArray(data.items);
	return {
		reportTitle: data.reportTitle ?? "Weight Summary Report",
		driver: textOrNotAvailable(data.driver),
		fromDate: toDate(data.period?.from),
		toDate: toDate(data.period?.to),
		generatedOn: data.generatedOn,
		items,
		totalGrossWeight: data.totalGrossWeight,
	};
}

function normalizeCollectionOrder(data = {}) {
	const normalizeItem = (item) => ({
		name: textOrNotAvailable(item.name ?? item.description),
		department: textOrNotAvailable(item.department),
		quantity: toNullableNumber(item.quantity),
		remarks: item.remarks ?? "",
	});
	return {
		reportTitle: data.reportTitle ?? "Collection Order",
		orderNumber: textOrNotAvailable(data.orderNumber),
		hotelName: textOrNotAvailable(data.hotelName),
		generatedOn: data.generatedOn,
		createdDate: data.createdDate,
		createdBy: textOrNotAvailable(data.createdBy),
		quantity: toNullableNumber(data.quantity),
		itemsTitle: data.itemsTitle ?? REPORT_TEXT.collectionOrder.items,
		items: asArray(data.items).map(normalizeItem),
		rewashItems: asArray(data.rewashItems).map(normalizeItem),
		signatureLabel: data.signature?.label ?? REPORT_TEXT.collectionOrder.signature,
		signatureName: data.signature?.name ?? "",
	};
}

// ---- table rows (display text) ----

const deliveryItemCells = (item, index) => [
	index + 1,
	item.name,
	item.department,
	formatNumber(item.quantity),
	item.unit,
];

const billingItemCells = (item) => [
	item.no,
	item.description,
	item.servicing,
	item.unit,
	formatMoney(item.unitPrice),
	...item.quantities.map(formatInteger),
	formatInteger(item.totalQuantity),
	formatInteger(item.billableQuantity),
	formatMoney(item.totalValue),
];

// Each row: label, one cell per delivery day, then three total cells
function billingSummaryRows(billing) {
	const { summary, taxLabel } = billing;
	return [
		{
			key: "quantity",
			label: REPORT_TEXT.billing.totalPieces,
			perDay: summary.totalQuantityPerDay.map(formatInteger),
			totals: [formatInteger(summary.totalQuantity), formatInteger(summary.billableQuantity), formatMoney(summary.totalValue)],
		},
		{
			key: "value",
			label: REPORT_TEXT.billing.totalValue,
			perDay: summary.totalValuePerDay.map(formatMoney),
			totals: ["", "", formatMoney(summary.totalValue)],
		},
		{ key: "tax", label: taxLabel, perDay: summary.taxPerDay.map(formatMoney), totals: ["", "", formatMoney(summary.taxTotal)] },
		{
			key: "subtotal",
			label: REPORT_TEXT.billing.subtotal,
			perDay: summary.subtotalPerDay.map(formatMoney),
			totals: ["", "", formatMoney(summary.subtotalTotal)],
		},
	];
}

const dailyItemCells = (item) => [
	item.department,
	item.linenType,
	formatNumber(item.linenIn),
	formatNumber(item.linenOut),
	formatNumber(item.stock),
	formatNumber(item.par),
];

const agingItemCells = (item) => [
	item.item,
	formatNumber(item.days31to60),
	formatNumber(item.days60plus),
	formatNumber(item.total),
];

const serviceOrderCells = (order) => [
	textOrNotAvailable(order.doDate),
	textOrNotAvailable(order.doNumber),
	textOrNotAvailable(order.customer),
	textOrNotAvailable(order.quantity),
	textOrNotAvailable(order.trolleyQty),
	textOrNotAvailable(order.weight),
	textOrNotAvailable(order.deliveredDate),
	textOrNotAvailable(order.department),
	textOrNotAvailable(order.driver),
];

const movementOrderCells = (order) => [order.doNumber, formatInteger(order.quantity), formatMoney(order.totalValue)];

const movementOrderTotalCells = (totals) => [
	"Total",
	formatOrNotAvailable(totals.ordersTotalQty, formatInteger),
	formatOrNotAvailable(totals.ordersTotalValue, formatMoney),
];

const movementLineCells = (line) => [
	line.description,
	line.department,
	formatInteger(line.quantity),
	formatMoneyOrNotAvailable(line.unitPrice),
	formatMoneyOrNotAvailable(line.totalValue),
];

// Undefined when there are no lines
const movementLineTotalCells = (lines, totalQuantity, totalValue) =>
	lines.length ? ["Total", "", formatOrNotAvailable(totalQuantity, formatInteger), "-", totalValue ? formatMoney(totalValue) : "-"] : undefined;

const weightItemCells = (item) => [
	formatSlashDate(item.date),
	textOrNotAvailable(item.doNumber),
	textOrNotAvailable(item.customer),
	textOrNotAvailable(item.deliveredBy),
	textOrNotAvailable(item.plNumber),
	textOrNotAvailable(item.trolley),
	numberOrNotAvailable(item.weightIncTrolley),
	numberOrNotAvailable(item.weight),
];

const weightTotalCells = (totalGrossWeight) => [
	"Total",
	"",
	"",
	"",
	"",
	"",
	"",
	numberOrNotAvailable(totalGrossWeight),
];

const collectionItemCells = (item) => [
	item.name,
	item.department,
	formatOrNotAvailable(item.quantity, formatInteger),
	item.remarks,
];

// Cells have an absolute x and width in PDF points. The column grid is the union of
// all x edges, and a cell spans the columns it covers. Styling follows pdf-generator.js.

// Same font the PDF uses and measures with. Excel for Windows has no Helvetica and uses Arial instead
const FONT_NAME = "Helvetica";
const PAGE_WIDTH = 595.28;
const PAGE_HEIGHT = 841.89;

// ---- layout helpers ----

const sumOf = (numbers) => numbers.reduce((total, number) => total + number, 0);


const spacer = (height) => ({ height, cells: [] });

// Lines a cell needs. Excel for Mac rounds font sizes to whole points (measured), so text
// that just fits in the PDF can wrap once more in Excel. Taking the larger count gives such
// a row one more line instead of cutting off text.
const cellLineCount = (text, size, width, bold) =>
	Math.max(countWrappedLines(text, size, width, bold), countWrappedLines(text, Math.round(size), width, bold));

// Largest bold size (0.5 steps) that fits the text in maxLines, like fitFontSize() in the PDF
const fitFontSize = (text, maxSize, minSize, width, maxLines) => {
	for (let size = maxSize; size > minSize; size -= 0.5) {
		if (countWrappedLines(text, size, width, true) <= maxLines) return size;
	}
	return minSize;
};

// Bold heading that shrinks to fit, with the PDF's 1.3 line height
const fittedHeadingRow = (text, width, { maxSize, minSize, maxLines }) => {
	const size = fitFontSize(text, maxSize, minSize, width, maxLines);
	return {
		// An Excel cell keeps about 3 points of inner padding each side and its glyphs can run a
		// few percent wider than the PDF's, so leave room for one more line when it is close
		// Excel for Mac rounds line heights up to whole points and needs about 3 points of padding
		height: cellLineCount(text, size, width * 0.97, true) * Math.ceil(Math.round(size) * 1.3) + 3,
		cells: [block(0, width, text, { size, bold: true })],
	};
};
const block = (x, width, text, style = {}) => ({ x, width, text, ...style });
// Height is for one line; long text wraps and the row grows to fit, like the PDF
const textRow = (height, width, text, style = {}) => ({
	height: height * countWrappedLines(text, style.size ?? 10, width, style.bold ?? false),
	cells: [block(0, width, text, style)],
});
const generatedOnRow = (width, text) => textRow(12, width, text, { size: 8, align: "right" });
const ruleRow = (width, height) => ({
	height,
	cells: [block(0, width, "", { borderBottom: { thick: true } })],
});

// Bordered table, like drawTable() in pdf-generator.js.
// A cell is a string, a number or { text, span, align, bold, size }.
function tableRows({
	x = 0,
	columns,
	headerRows = [],
	rows,
	fontSize = 8,
	headerFontSize = fontSize,
	minHeight = 20,
	headerMinHeight = 18,
	padding = 6,
	lineHeight,
	headerBold = true,
}) {
	const columnX = columns.map((_, index) => x + sumOf(columns.slice(0, index).map((column) => column.width)));
	const buildRow = (cellSpecs, { isHeader, rowBold, rowMinHeight }) => {
		const size = isHeader ? headerFontSize : fontSize;
		// The PDF uses 1.2 line height for header rows
		const rowLineHeight = isHeader ? headerFontSize * 1.2 : lineHeight;
		let columnIndex = 0;
		const cells = [];
		for (const spec of cellSpecs) {
			const cellSpec = typeof spec === "object" && spec !== null ? spec : { text: spec };
			const span = Math.min(cellSpec.span ?? 1, columns.length - columnIndex);
			const width = sumOf(columns.slice(columnIndex, columnIndex + span).map((column) => column.width));
			const column = columns[columnIndex];
			cells.push({
				x: columnX[columnIndex],
				width,
				text: cellSpec.text,
				size: cellSpec.size ?? size,
				bold: cellSpec.bold ?? rowBold,
				align: cellSpec.align ?? (isHeader ? column?.headerAlign : column?.align) ?? "left",
				// Excel has no cell padding, one indent level stands in for the PDF padding
				indent: 1,
				border: true,
				valign: "middle",
				wrap: true,
			});
			columnIndex += span;
		}
		const contentHeight = Math.max(
			...cells.map(
				(cell) => cellLineCount(cell.text, cell.size, cell.width - padding * 2, cell.bold) * (rowLineHeight ?? cell.size * 1.25) + padding * 2,
			),
		);
		return { height: Math.max(rowMinHeight, contentHeight), cells };
	};
	return markTable(
		headerRows.map((cellSpecs) =>
			buildRow(cellSpecs, { isHeader: true, rowBold: headerBold, rowMinHeight: headerMinHeight }),
		),
		rows.map((row) =>
			buildRow(row.cells, { isHeader: false, rowBold: row.bold ?? false, rowMinHeight: row.minHeight ?? minHeight }),
		),
	);
}

// Marks rows for writeWorksheet's page breaks, like the PDF tables: the header repeats
// on each new page and stays on the same page as the first body row.
function markTable(headerRows, bodyRows) {
	const table = { headerRows };
	headerRows.forEach((row) => (row.headerOf = table));
	bodyRows.forEach((row) => (row.bodyOf = table));
	if (headerRows.length) {
		headerRows[0].keepTogether = sumOf(headerRows.map((row) => row.height)) + (bodyRows[0]?.height ?? 0);
	}
	return [...headerRows, ...bodyRows];
}

// Borderless table with rules, like drawLineTable() in pdf-generator.js
function lineTableRows({
	x = 0,
	width,
	columns,
	rows,
	totalRow,
	emptyText,
	fontSize,
	lineHeight,
	paddingHorizontal = 4,
	paddingVertical,
	headerBottomRule = false,
	totalRuleThick,
	emptyHeight,
	headerFill,
}) {
	const columnWidths = columns.map((column) => column.weight * width);
	const columnX = columnWidths.map((_, index) => x + sumOf(columnWidths.slice(0, index)));
	const buildRow = (values, { bold, borderTop, borderBottom, fill, heightAdjustment = 0 }) => {
		const cells = values.map((value, index) => ({
			x: columnX[index],
			width: columnWidths[index],
			text: value,
			size: fontSize,
			bold,
			align: columns[index].align,
			indent: 1,
			valign: "middle",
			wrap: true,
			borderTop,
			borderBottom,
			fill,
		}));
		const lineCount = Math.max(
			...cells.map((cell) => cellLineCount(cell.text, fontSize, cell.width - paddingHorizontal * 2, bold)),
		);
		return { height: lineCount * lineHeight + paddingVertical * 2 + heightAdjustment, cells };
	};
	const headerRows = [
		buildRow(
			columns.map((column) => column.label),
			// A filled header is bold and has no rules
			headerFill ? { bold: true, fill: headerFill } : {
				bold: false,
				borderTop: {},
				borderBottom: headerBottomRule ? {} : undefined,
				heightAdjustment: headerBottomRule ? -2 : 0,
			},
		),
	];
	const resultRows = [];
	if (rows.length) {
		rows.forEach((values) =>
			resultRows.push(buildRow(values, { bold: false })),
		);
	} else {
		resultRows.push({
			height: emptyHeight,
			cells: [block(x, width, emptyText, { size: fontSize, align: "center", valign: "middle" })],
		});
	}
	if (totalRow) {
		resultRows.push(
			buildRow(totalRow, {
				bold: true,
				borderTop: { thick: totalRuleThick },
				heightAdjustment: -4,
			}),
		);
	}
	return markTable(headerRows, resultRows);
}

// ---- layout to worksheet ----

const BORDER_SIDES = ["top", "left", "bottom", "right"];

function fontFor(cell) {
	return {
		name: FONT_NAME,
		size: cell.size ?? 10,
		bold: cell.bold ?? false,
		color: { argb: "FF000000" },
	};
}

const A4_POINTS = { portrait: [PAGE_WIDTH, PAGE_HEIGHT], landscape: [PAGE_HEIGHT, PAGE_WIDTH] };

// Page breaks the same way the PDF generators place them, instead of leaving them to
// the spreadsheet app: a row (or a keepTogether block) that does not fit goes to the
// next page, a table header repeats on each new page, and a new page drops leading spacers.
function paginate(layout) {
	const paperHeight = A4_POINTS[layout.orientation][1];
	const pageHeight = paperHeight - layout.margins.top - layout.margins.bottom;
	const pagedRows = [];
	let usedHeight = 0;
	for (const row of layout.rows) {
		const isSpacer = !row.cells.length;
		if (isSpacer && usedHeight === 0 && pagedRows.length) continue;
		if (usedHeight > 0 && usedHeight + (row.keepTogether ?? row.height) > pageHeight) {
			pagedRows[pagedRows.length - 1].pageBreak = true;
			usedHeight = 0;
			if (isSpacer) continue;
			for (const headerRow of row.bodyOf?.headerRows ?? []) {
				pagedRows.push({ ...headerRow, keepTogether: undefined });
				usedHeight += headerRow.height;
			}
		}
		pagedRows.push({ ...row });
		usedHeight += row.height;
	}
	return pagedRows;
}

function writeWorksheet(layout) {
	// A fit-to-width sheet gets its page breaks from the app (Excel ignores manual breaks then)
	const rows = layout.fitToWidth ? layout.rows : paginate(layout);
	const workbook = new ExcelJS.Workbook();
	const worksheet = workbook.addWorksheet("Report", {
		views: [{ showGridLines: false }],
		pageSetup: {
			paperSize: 9,
			orientation: layout.orientation,
			// 100% so the app prints at the same size the PDF uses, unless the sheet is wider than the page
			fitToPage: Boolean(layout.fitToWidth),
			fitToWidth: 1,
			fitToHeight: 0,
			scale: 100,
			margins: {
				left: layout.margins.left / 72,
				right: layout.margins.right / 72,
				top: layout.margins.top / 72,
				bottom: layout.margins.bottom / 72,
				header: 0.3,
				footer: 0.3,
			},
		},
	});

	if (layout.fitToWidth) {
		// The app sets the page breaks here, so repeat the table header on each page like the PDF
		const headerRowNumbers = rows.flatMap((row, index) => (row.headerOf ? [index + 1] : []));
		if (headerRowNumbers.length) worksheet.pageSetup.printTitlesRow = `${headerRowNumbers[0]}:${headerRowNumbers.at(-1)}`;
	}

	const roundedEdge = (edge) => Math.round(edge * 100) / 100;
	const edges = new Set([0]);
	layout.rows.forEach((row) =>
		row.cells.forEach((cell) => {
			edges.add(roundedEdge(cell.x));
			edges.add(roundedEdge(cell.x + cell.width));
		}),
	);
	const sortedEdges = [...edges].sort((first, second) => first - second);
	const edgeIndex = (edge) => {
		const target = roundedEdge(edge);
		return sortedEdges.findIndex((candidate) => Math.abs(candidate - target) < 0.02);
	};

	// Excel for Mac: 1 width unit = 6 pt, columns round to whole points (measured). Edges stay whole points, 1 pt inside the page, so the last column never spills.
	// LibreOffice (5.55) and Excel for Windows (about 5.25) print narrower, so it still fits.
	const printableWidth = A4_POINTS[layout.orientation][0] - layout.margins.left - layout.margins.right;
	const columnLimit = layout.fitToWidth ? Infinity : Math.floor(printableWidth) - 1;
	const columnEdge = (edge) => Math.min(Math.floor(edge), columnLimit);
	worksheet.columns = sortedEdges.slice(1).map((edge, index) => ({
		width: Math.max(0.1, (columnEdge(edge) - columnEdge(sortedEdges[index])) / 6),
	}));

	const borderStyleFor = (rule) => (rule.thick ? "medium" : "thin");
	const black = { argb: "FF000000" };

	rows.forEach((row, rowIndex) => {
		const rowNumber = rowIndex + 1;
		worksheet.getRow(rowNumber).height = row.height;
		if (row.pageBreak) worksheet.getRow(rowNumber).addPageBreak();
		row.cells.forEach((cell) => {
			const firstColumn = edgeIndex(cell.x) + 1;
			const lastColumn = edgeIndex(cell.x + cell.width);
			const lastRow = rowNumber + (cell.rowSpan ?? 1) - 1;
			if (lastColumn > firstColumn || lastRow > rowNumber) {
				worksheet.mergeCells(rowNumber, firstColumn, lastRow, lastColumn);
			}
			const target = worksheet.getCell(rowNumber, firstColumn);
			target.value = cell.parts
				? { richText: cell.parts.map((part) => ({ text: part.text, font: fontFor({ ...cell, ...part }) })) }
				: cell.text ?? "";
			target.font = fontFor(cell);
			target.alignment = {
				horizontal: cell.align ?? "left",
				vertical: cell.valign ?? "top",
				wrapText: cell.wrap ?? true,
				textRotation: cell.rotate ?? 0,
				shrinkToFit: cell.shrinkToFit ?? false,
				indent: cell.indent ?? 0,
			};
			if (cell.fill) target.fill = { type: "pattern", pattern: "solid", fgColor: { argb: cell.fill } };
			const border = {};
			if (cell.border) {
				BORDER_SIDES.forEach((key) => (border[key] = { style: "thin", color: black }));
			}
			if (cell.borderTop) border.top = { style: borderStyleFor(cell.borderTop), color: black };
			if (cell.borderBottom) border.bottom = { style: borderStyleFor(cell.borderBottom), color: black };
			if (Object.keys(border).length) target.border = border;
		});
	});
	return workbook;
}

// ---- delivery order ----

function deliveryOrderLayout(data = {}) {
	const order = normalizeDeliveryOrder(data);
	const { company, customer, deliverTo, items, hasTrolley, trolleyQuantity, trolleyIds } = order;
	const labels = REPORT_TEXT.deliveryOrder;
	const totalWeight = hasValue(order.totalWeight) ? `${formatNumber(order.totalWeight)} ${order.weightUnit}` : NOT_AVAILABLE;
	const heightOf = (rows) => sumOf(rows.map((row) => row.height));

	// Distances and sizes below follow generateDeliveryOrderPdf
	const margins = { top: 40, right: 36, bottom: 40, left: 36 };
	const contentWidth = PAGE_WIDTH - margins.left - margins.right;
	const infoWidth = 210;
	const infoX = contentWidth - infoWidth;
	const companyWidth = contentWidth - infoWidth - 16;

	// Header: company name and address on the left, title and info table on the right
	const infoRows = tableRows({
		x: infoX,
		columns: [{ width: 76 }, { width: 134 }],
		rows: [
			{ cells: [{ text: "DO Number", bold: true }, order.doNumber] },
			{ cells: [{ text: "Date", bold: true }, formatLongDate(order.date)] },
			{ cells: [{ text: "Driver", bold: true }, order.driver] },
			{ cells: [{ text: "Total Weight", bold: true }, totalWeight] },
			{ cells: [{ text: "Servicing", bold: true }, order.servicing] },
		],
		fontSize: 8.5,
		minHeight: 18,
	});
	const headerRows = [
		{ height: 26, cells: [block(infoX, infoWidth, labels.title, { size: 16, bold: true, align: "right" })] },
		...infoRows,
	];
	const infoBottom = heightOf(headerRows);
	const nameSize = fitFontSize(company.name, 16, 8, companyWidth, 3);
	const nameHeight = countWrappedLines(company.name, nameSize, companyWidth, true) * nameSize * 1.3;
	if (infoBottom < nameHeight + 3) headerRows.push(spacer(nameHeight + 3 - infoBottom));
	// Merged cells follow row edges, so the address starts at the first row edge below the name
	let nameRowCount = 1;
	while (heightOf(headerRows.slice(0, nameRowCount)) < nameHeight + 3) nameRowCount++;
	const addressBottom = heightOf(headerRows.slice(0, nameRowCount)) + countWrappedLines(company.address, 9, companyWidth, false) * 12;
	if (addressBottom > heightOf(headerRows)) headerRows.push(spacer(addressBottom - heightOf(headerRows)));
	headerRows[0].cells.unshift(
		block(0, companyWidth, company.name, { size: nameSize, bold: true, rowSpan: nameRowCount }),
	);
	headerRows[nameRowCount].cells.unshift(
		block(0, companyWidth, company.address, { size: 9, rowSpan: headerRows.length - nameRowCount }),
	);
	// The rule sits 8 below the address or 4 below the info table, whichever is lower
	const ruleHeight = Math.max(addressBottom + 8, infoBottom + 4) - heightOf(headerRows);

	// Bill To and Deliver To boxes
	const boxWidth = (contentWidth - 10) / 2;
	const boxX = boxWidth + 10;
	const boxInnerWidth = boxWidth - 20;
	const deliverNameSize = fitFontSize(deliverTo.name, 10, 7, boxInnerWidth, 2);
	const addressLinesHeight = (address) => countWrappedLines(address, 9, boxInnerWidth, false) * 12;
	const boxHeight =
		Math.max(
			addressLinesHeight(customer.address),
			10 + countWrappedLines(deliverTo.name, deliverNameSize, boxInnerWidth, true) * deliverNameSize * 1.3 + 6 + addressLinesHeight(deliverTo.address),
		) + 20;
	const boxFor = (x, parts) => block(x, boxWidth, "", { parts: [{ text: "\n", size: 8 }, ...parts], border: true, valign: "top", indent: 1 });
	const headingStyle = { size: 9, bold: true };

	const attentionLabelWidth = measureTextWidth(labels.attention, 9, true);
	const attentionX = (contentWidth - (attentionLabelWidth + 6 + 220)) / 2;

	const itemTableRows = tableRows({
		columns: [
			{ width: 34, align: "center", headerAlign: "center" },
			{ width: 180 },
			{ width: 110 },
			{ width: 80, align: "right", headerAlign: "right" },
			{ width: contentWidth - 34 - 180 - 110 - 80, align: "center", headerAlign: "center" },
		],
		headerRows: [labels.itemHeaders],
		rows: [
			...(items.length
				? items.map((item, index) => ({ cells: deliveryItemCells(item, index) }))
				: [{ cells: [{ text: labels.noItems, span: 5, align: "center" }], minHeight: 32 }]),
			{
				cells: [
					{ text: labels.totalQuantity, span: 3, bold: true },
					{ text: formatNumber(order.totalQuantity), align: "right", bold: true },
					{ text: order.quantityUnit, align: "center", bold: true },
				],
			},
		],
		fontSize: 8.8,
		headerFontSize: 8,
		minHeight: 24,
	});

	// Trolley details on the left, signature lines on the right, 25 apart
	const columnWidth = (contentWidth - 30) / 2;
	const signatureX = columnWidth + 30;
	const signatureLabels = [labels.receivedBy, labels.name, labels.date, labels.time];
	const signatureLabelWidth = Math.max(...signatureLabels.map((label) => measureTextWidth(label, 9, true)));
	const lineX = signatureX + signatureLabelWidth + 4;
	const trolleyCells = [
		[labels.trolleyQuantity, numberOrNotAvailable(trolleyQuantity)],
		[labels.trolleyIds, textOrNotAvailable(trolleyIds)],
	];
	const signatureRows = signatureLabels.flatMap((label, index) => [
		{
			height: 10,
			cells: [
				...(hasTrolley && trolleyCells[index]
					? [
							block(0, 105, trolleyCells[index][0], { size: 9, bold: true, rowSpan: 2 }),
							block(105, columnWidth - 105, trolleyCells[index][1], { size: 9, rowSpan: 2 }),
						]
					: []),
				block(signatureX, signatureLabelWidth + 4, label, { size: 9, bold: true, wrap: false }),
				block(lineX, signatureX + columnWidth - lineX, "", { borderBottom: {} }),
			],
		},
		spacer(15),
	]);
	signatureRows[0].keepTogether = signatureLabels.length * 25 + 24;

	const notice = labels.notice;
	return {
		orientation: "portrait",
		margins,
		rows: [
			...headerRows,
			ruleRow(contentWidth, ruleHeight),
			spacer(16),
			{
				height: 15,
				keepTogether: boxHeight + 56,
				cells: [block(0, boxWidth, labels.billTo, headingStyle), block(boxX, boxWidth, labels.deliverTo, headingStyle)],
			},
			{
				height: boxHeight,
				cells: [
					boxFor(0, [{ text: customer.address, size: 9 }]),
					boxFor(boxX, [
						{ text: `${deliverTo.name}\n`, bold: true, size: deliverNameSize },
						{ text: deliverTo.address, size: 9 },
					]),
				],
			},
			spacer(16),
			{
				height: 10,
				cells: [
					block(attentionX, attentionLabelWidth + 6, labels.attention, { size: 9, bold: true, wrap: false }),
					block(attentionX + attentionLabelWidth + 6, 220, "", { borderBottom: {} }),
				],
			},
			spacer(24),
			{ height: 15, cells: [block(0, contentWidth, labels.itemsHeading, headingStyle)] },
			...itemTableRows,
			spacer(16),
			{
				height: countWrappedLines(notice, 8, contentWidth, false) * 11,
				keepTogether: 50,
				cells: [block(0, contentWidth, notice, { size: 8 })],
			},
			spacer(24),
			...signatureRows,
			{ height: 12, cells: [block(signatureX, columnWidth, labels.chop, { size: 9, bold: true })] },
		],
	};
}

// ---- billing ----

function billingLayout(data = {}) {
	const billing = normalizeBilling(data);
	const { deliveries, deliveryCount, items, summary, taxLabel, monthRange } = billing;
	const labels = REPORT_TEXT.billing;

	// 42 fits 99,999.99, 84 fits the group header
	const dayWidth = Math.max(42, 84 / deliveryCount);
	const margins = { top: 28, right: 24, bottom: 28, left: 24 };
	const contentWidth = 412 + deliveryCount * dayWidth;
	// The PDF page is as wide as the table needs (at least A4 landscape) and the title, rule and
	// footer span it. Excel cannot print a custom width, so the sheet is shrunk to fit A4 landscape.
	const pageContentWidth = Math.max(PAGE_HEIGHT - margins.left - margins.right, contentWidth);
	const columns = [
		{ width: 22, align: "center", headerAlign: "center" },
		{ width: 108 },
		{ width: 44, align: "center", headerAlign: "center" },
		{ width: 30, align: "center", headerAlign: "center" },
		{ width: 56, align: "right", headerAlign: "right" },
		...Array.from({ length: deliveryCount }, () => ({ width: dayWidth, align: "right", headerAlign: "center" })),
		{ width: 46, align: "right", headerAlign: "right" },
		{ width: 50, align: "right", headerAlign: "right" },
		{ width: 56, align: "right", headerAlign: "right" },
	];
	const tableBody = items.length
		? [
				...items.map((item) => ({ cells: billingItemCells(item) })),
				...billingSummaryRows(billing).map((row) => ({
					cells: [
						{ text: row.label, span: 5, bold: true },
						...[...row.perDay, ...row.totals].map((text) => ({ text, align: "right", bold: true })),
					],
				})),
			]
		: [{ cells: [{ text: labels.noItems, span: deliveryCount + 8, align: "center" }], minHeight: 30 }];

	const blankLeading = ["", "", "", "", ""];
	const blankTrailing = ["", "", ""];
	return {
		orientation: "landscape",
		fitToWidth: true,
		margins,
		rows: [
			textRow(22, pageContentWidth, billing.reportTitle, { size: 16, bold: true }),
			textRow(16, pageContentWidth, billing.hotelName, { size: 11, bold: true }),
			{
				height: 14,
				cells: [
					block(
						0,
						pageContentWidth,
						`${billing.department}  |  From ${formatDayMonthYear(monthRange.from)} To ${formatDayMonthYear(monthRange.to)}`,
						{ size: 9, borderBottom: { thick: true } },
					),
				],
			},
			spacer(12),
			...tableRows({
				columns,
				headerRows: [
					[
						...labels.headers,
						{ text: labels.deliveredQuantity, span: deliveryCount, align: "center" },
						...labels.totalHeaders,
					],
					[
						...blankLeading,
						...deliveries.map((delivery) => ({ text: formatDayMonth(delivery.date), align: "center" })),
						...blankTrailing,
					],
					[
						...blankLeading,
						...deliveries.map((delivery) => ({ text: delivery.doNumber, align: "center", size: 4.2 })),
						...blankTrailing,
					],
				],
				rows: tableBody,
				fontSize: 5.8,
				headerFontSize: 5,
				minHeight: 18,
				headerMinHeight: 14,
				lineHeight: 7,
			}),
			spacer(8),
			generatedOnRow(pageContentWidth, `Generated on ${formatDateTime(billing.generatedOn)}`),
		],
	};
}

// ---- daily summary ----

function dailyLayout(data = {}) {
	const daily = normalizeDaily(data);
	const items = daily.items;
	const labels = REPORT_TEXT.daily;
	const margins = { top: 40, right: 36, bottom: 40, left: 36 };
	const contentWidth = PAGE_WIDTH - margins.left - margins.right;
	const numberColumn = { width: 80, align: "right", headerAlign: "right" };
	return {
		orientation: "portrait",
		margins,
		rows: [
			fittedHeadingRow(daily.reportTitle, contentWidth, { maxSize: 16, minSize: 9, maxLines: 2 }),
			spacer(4),
			fittedHeadingRow(daily.hotelName, contentWidth, { maxSize: 11, minSize: 7, maxLines: 2 }),
			spacer(4),
			{
				height: 14,
				cells: [block(0, contentWidth, formatLongDate(daily.date), { size: 9, borderBottom: { thick: true } })],
			},
			spacer(14),
			...tableRows({
				columns: [
					{ width: 80, align: "left", headerAlign: "left" },
					{ width: contentWidth - 400 },
					numberColumn,
					numberColumn,
					numberColumn,
					numberColumn,
				],
				headerRows: [labels.headers],
				rows: items.length
					? items.map((item) => ({ cells: dailyItemCells(item) }))
					: [{ cells: [{ text: labels.noItems, span: 6, align: "center" }], minHeight: 32 }],
				fontSize: 9,
				headerFontSize: 8.5,
				minHeight: 26,
				headerMinHeight: 22,
				padding: 6,
			}),
			spacer(6),
			generatedOnRow(contentWidth, `Generated on ${formatLocaleStamp(daily.generatedOn)}`),
		],
	};
}

// ---- non-movement (inventory aging) ----

function nonMovementLayout(data = {}) {
	const report = normalizeNonMovement(data);
	const items = report.items;
	const labels = REPORT_TEXT.nonMovement;
	const margins = { top: 36, right: 36, bottom: 36, left: 36 };
	const contentWidth = PAGE_WIDTH - margins.left - margins.right;
	const firstColumnWidth = contentWidth * 0.22;
	const agingColumnWidth = (contentWidth - firstColumnWidth) / 3;
	const agingColumn = { width: agingColumnWidth, align: "right", headerAlign: "center" };

	const bodyRows = [];
	let currentCustomer = "";
	for (const item of items) {
		if (item.customer !== currentCustomer) {
			currentCustomer = item.customer;
			bodyRows.push({
				cells: [{ text: `Customer: ${currentCustomer}`, span: 4, bold: true }],
				minHeight: 20,
			});
		}
		bodyRows.push({ cells: agingItemCells(item) });
	}
	const headerStyle = { bold: true };
	return {
		orientation: "portrait",
		margins,
		rows: [
			fittedHeadingRow(report.reportTitle, contentWidth, { maxSize: 16, minSize: 9, maxLines: 2 }),
			spacer(4),
			fittedHeadingRow(report.hotelName, contentWidth, { maxSize: 11, minSize: 7, maxLines: 2 }),
			spacer(16),
			...tableRows({
				columns: [{ width: firstColumnWidth }, agingColumn, agingColumn, agingColumn],
				headerRows: [
					[
						{ text: labels.item, align: "center", ...headerStyle },
						{ text: labels.daysSinceLastSeen, span: 2, align: "center", ...headerStyle },
						{ text: labels.total, align: "center", ...headerStyle },
					],
					[
						"",
						{ text: labels.agingHeaders[0], align: "left", ...headerStyle },
						{ text: labels.agingHeaders[1], align: "left", ...headerStyle },
						"",
					],
				],
				rows: bodyRows.length
					? bodyRows
					: [{ cells: [{ text: labels.noItems, span: 4, align: "center" }], minHeight: 32 }],
				fontSize: 9,
				headerFontSize: 8.5,
				minHeight: 28,
				headerMinHeight: 20,
				padding: 6,
			}),
			spacer(6),
			generatedOnRow(contentWidth, `Generated on ${formatLocaleStamp(report.generatedOn)}`),
		],
	};
}

// ---- service summary (linen delivery orders) ----

function serviceSummaryLayout(data = {}) {
	const report = normalizeServiceSummary(data);
	const orders = report.orders;
	const labels = REPORT_TEXT.serviceSummary;
	const margins = { top: 36, right: 24, bottom: 32, left: 24 };
	const contentWidth = PAGE_HEIGHT - margins.left - margins.right;
	const titleWidth = contentWidth * 0.6;
	return {
		orientation: "landscape",
		margins,
		rows: [
			{
				height: 21,
				cells: [
					block(0, titleWidth, labels.title, { size: 16, bold: true }),
					block(titleWidth, contentWidth - titleWidth, `Generated On ${formatDateTime(report.generatedOn)}`, { size: 8, align: "right" }),
				],
			},
			textRow(16, titleWidth, report.hotelName, { size: 11, bold: true }),
			textRow(15, titleWidth, `From ${report.from} To ${report.to}`, { size: 9 }),
			...tableRows({
				columns: [
					{ width: 65, headerAlign: "center" },
					{ width: 92 },
					{ width: 125 },
					{ width: 55, align: "right", headerAlign: "right" },
					{ width: 62, align: "right", headerAlign: "right" },
					{ width: 55, align: "right", headerAlign: "right" },
					{ width: 122 },
					{ width: 90 },
					{ width: 105 },
				],
				headerRows: [labels.headers],
				rows: orders.length
					? orders.map((order) => ({ cells: serviceOrderCells(order) }))
					: [{ cells: [{ text: labels.noOrders, span: 9, align: "center" }], minHeight: 32 }],
				fontSize: 7.5,
				headerFontSize: 7.5,
				minHeight: 28,
				headerMinHeight: 24,
				padding: 4,
			}),
		],
	};
}

// ---- movement summary (rewash report) ----

function movementSummaryLayout(data = {}) {
	const report = normalizeMovementSummary(data);
	const { currency, orders, items, rewashItems, totals } = report;
	const labels = REPORT_TEXT.movementSummary;

	const margins = { top: 40, right: 40, bottom: 40, left: 40 };
	const contentWidth = PAGE_HEIGHT - margins.left - margins.right;
	const tableX = 10;
	const tableWidth = contentWidth - tableX;
	const generatedWidth = 200;
	const valueX = 166;

	const headingRow = (text, withRule) => ({
		height: 14,
		cells: [block(0, contentWidth, text, { size: 9, bold: true, borderBottom: withRule ? {} : undefined })],
	});
	const lineTable = (columns, tableRowsValues, totalRow, emptyText) =>
		lineTableRows({
			x: tableX,
			width: tableWidth,
			columns,
			rows: tableRowsValues,
			totalRow,
			emptyText,
			fontSize: 9,
			lineHeight: 11,
			paddingVertical: 8,
			headerBottomRule: true,
			totalRuleThick: true,
			emptyHeight: 28,
		});
	const lineColumns = [
		{ label: labels.lineHeaders[0], weight: 0.38, align: "left" },
		{ label: labels.lineHeaders[1], weight: 0.25, align: "left" },
		{ label: labels.lineHeaders[2], weight: 0.11, align: "right" },
		{ label: `Unit Price (${currency})`, weight: 0.13, align: "right" },
		{ label: `Amount (${currency})`, weight: 0.13, align: "right" },
	];

	return {
		orientation: "landscape",
		margins,
		rows: [
			{
				height: 14,
				cells: [
					block(6, 154, `${report.reportTitle}:`, { size: 10 }),
					block(valueX, contentWidth - valueX - generatedWidth, formatWordDate(report.reportDate), { size: 10, bold: true }),
					block(contentWidth - generatedWidth, generatedWidth, `Generated On ${formatDateTime(report.generatedOn)}`, {
						size: 10,
						align: "right",
					}),
				],
			},
			spacer(6),
			{
				height: 20,
				cells: [
					block(6, 154, labels.hotel, { size: 10, valign: "bottom" }),
					block(valueX, contentWidth - valueX, report.hotelName, { size: 14, bold: true }),
				],
			},
			spacer(18),
			headingRow(labels.summary, false),
			spacer(4),
			...tableRows({
				columns: [
					{ width: contentWidth * 0.25, align: "center", headerAlign: "center" },
					{ width: contentWidth * 0.25, align: "center", headerAlign: "center" },
					{ width: contentWidth * 0.5, align: "center", headerAlign: "center" },
				],
				headerRows: [[...labels.summaryHeaders, `Total Order Amount (${currency})`]],
				rows: [
					{
						cells: [
							formatOrNotAvailable(totals.totalOrders, formatInteger),
							formatOrNotAvailable(totals.totalQty, formatInteger),
							formatOrNotAvailable(totals.totalValue, formatMoney),
						],
					},
				],
				fontSize: 9,
				headerFontSize: 9,
				minHeight: 24,
				headerMinHeight: 18,
				headerBold: false,
			}),
			spacer(22),
			headingRow(labels.orders, true),
			spacer(8),
			...lineTable(
				[
					{ label: labels.orderHeaders[0], weight: 0.45, align: "left" },
					{ label: labels.orderHeaders[1], weight: 0.15, align: "right" },
					{ label: `Amount (${currency}) (Exclude Tax)`, weight: 0.4, align: "right" },
				],
				orders.map(movementOrderCells),
				orders.length ? movementOrderTotalCells(totals) : undefined,
				labels.noOrders,
			),
			spacer(22),
			headingRow(labels.items, true),
			spacer(8),
			...lineTable(lineColumns, items.map(movementLineCells), movementLineTotalCells(items, totals.itemsTotalQty, totals.itemsTotalValue), labels.noItems),
			spacer(22),
			headingRow(labels.rewashItems, true),
			spacer(8),
			...lineTable(
				lineColumns,
				rewashItems.map(movementLineCells),
				movementLineTotalCells(rewashItems, totals.rewashTotalQty, totals.rewashTotalValue),
				labels.noRewashItems,
			),
		],
	};
}

// ---- weight summary ----

function weightSummaryLayout(data = {}) {
	const report = normalizeWeightSummary(data);
	const { driver, items } = report;
	const labels = REPORT_TEXT.weightSummary;

	const margins = { top: 32, right: 32, bottom: 32, left: 32 };
	const contentWidth = PAGE_HEIGHT - margins.left - margins.right;
	const titleWidth = contentWidth * 0.7;
	const columns = [
		{ label: labels.headers[0], weight: 0.08, align: "left" },
		{ label: labels.headers[1], weight: 0.1, align: "left" },
		{ label: labels.headers[2], weight: 0.31, align: "left" },
		{ label: labels.headers[3], weight: 0.08, align: "left" },
		{ label: labels.headers[4], weight: 0.1, align: "left" },
		{ label: labels.headers[5], weight: 0.11, align: "left" },
		{ label: labels.headers[6], weight: 0.13, align: "right" },
		{ label: labels.headers[7], weight: 0.09, align: "right" },
	];
	return {
		orientation: "landscape",
		margins,
		rows: [
			{
				height: 24,
				cells: [
					block(0, titleWidth, report.reportTitle, { size: 17, bold: true }),
					block(titleWidth, contentWidth - titleWidth, `Generated On ${formatDateTime(report.generatedOn)}`, {
						size: 8,
						align: "right",
					}),
				],
			},
			textRow(14, contentWidth, driver, { size: 10, bold: true }),
			{
				height: 12,
				cells: [block(0, contentWidth, `From ${formatDayMonthYear(report.fromDate)} To ${formatDayMonthYear(report.toDate)}`, { size: 7.5, bold: true })],
			},
			spacer(14),
			...lineTableRows({
				width: contentWidth,
				columns,
				rows: items.map((item) => weightItemCells(item)),
				totalRow: weightTotalCells(report.totalGrossWeight),
				emptyText: labels.noDeliveries,
				fontSize: 7.5,
				lineHeight: 9.5,
				paddingVertical: 5.5,
				totalRuleThick: true,
				emptyHeight: 26,
			}),
		],
	};
}

// ---- day grid: qc torn and discard, linen movement ----

// Sizes follow dayGrid.ts in lc-pdf: fixed side columns, day columns share the rest of the
// A4 landscape width, and rows shrink (14 down to 8) so the table fits one page
const DAY_GRID_SIZES = { margin: 24, headerHeight: 40, number: 20, item: 110, kind: 42, total: 34, maxRowHeight: 14, minRowHeight: 8 };

// One column per day, two lines per item, a total column and total lines (QC and linen movement)
function dayGridLayout(report) {
	const { margin, headerHeight, number, item, kind, total, maxRowHeight, minRowHeight } = DAY_GRID_SIZES;
	const margins = { top: margin, right: margin, bottom: margin, left: margin };
	const contentWidth = PAGE_HEIGHT - margin * 2;
	const dayColumns = report.dayLabels.length;
	const day = (contentWidth - number - item - kind - total) / Math.max(dayColumns, 1);
	const dayX = (index) => number + item + kind + day * index;
	const totalX = dayX(dayColumns);

	const titleRows = [
		{ text: report.reportTitle, size: 16 },
		{ text: report.hotelName, size: 11 },
		{ text: report.periodText, size: 11 },
	]
		.filter(({ text }) => text)
		.map(({ text, size }) => ({ height: size * 1.3 + 4, cells: [block(0, contentWidth, text, { size, bold: true })] }));
	const titleHeight = sumOf(titleRows.map((row) => row.height)) + 8;
	const rowCount = report.rows.length * 2 + report.totalLines.length;
	const rowHeight = Math.min(maxRowHeight, Math.max(minRowHeight, (PAGE_WIDTH - margin * 2 - titleHeight - headerHeight) / rowCount));
	const fontSize = Math.min(7.5, rowHeight - 3);

	// Shrink to fit, like the PDF grid, so big counts still show in the narrow day columns
	const cell = (x, width, text, style = {}) =>
		block(x, width, text, { size: fontSize, align: "center", valign: "middle", border: true, wrap: false, shrinkToFit: true, ...style });
	const header = { bold: true };
	const headerRow = {
		height: headerHeight,
		cells: [
			cell(0, number, "NO", header),
			cell(number, item, "ITEM", header),
			cell(number + item, kind, "", header),
			...report.dayLabels.map((label, dayIndex) =>
				cell(dayX(dayIndex), day, label, { ...header, size: Math.min(5.5, day * 0.3), rotate: 90, wrap: false }),
			),
			cell(totalX, total, "TOTAL", header),
		],
	};
	const lineCells = (line) => [
		cell(number + item, kind, line.label, { bold: true }),
		...line.values.map((value, dayIndex) => cell(dayX(dayIndex), day, value || "")),
	];
	const itemRows = report.rows.flatMap((row, index) => {
		const [first, second] = row.lines;
		return [
			{
				height: rowHeight,
				// The two lines of an item share merged cells, so they stay on one page
				keepTogether: rowHeight * 2,
				cells: [
					cell(0, number, index + 1, { rowSpan: 2 }),
					cell(number, item, row.item, { rowSpan: 2 }),
					...lineCells(first),
					row.total === undefined
						? cell(totalX, total, first.total, { bold: true })
						: cell(totalX, total, row.total, { rowSpan: 2, bold: true, size: fontSize + 1.5 }),
				],
			},
			{
				height: rowHeight,
				cells: [...lineCells(second), ...(row.total === undefined ? [cell(totalX, total, second.total, { bold: true })] : [])],
			},
		];
	});
	const totalRows = report.totalLines.map((line) => ({
		height: rowHeight,
		cells: [
			cell(0, number + item + kind, line.label, header),
			...line.values.map((value, dayIndex) => cell(dayX(dayIndex), day, value, header)),
			cell(totalX, total, line.total, header),
		],
	}));

	return {
		orientation: "landscape",
		margins,
		rows: [...titleRows, spacer(8), ...markTable([headerRow], [...itemRows, ...totalRows])],
	};
}

// ---- inventory ----

// Sizes and gaps follow generateInventoryReport.ts. Shows the backend numbers as given, totals too.
function inventoryLayout(data = {}) {
	const margins = { top: 40, right: 36, bottom: 40, left: 36 };
	const contentWidth = PAGE_WIDTH - margins.left - margins.right;
	const columnsFor = (count, nameWidth) => [
		{ width: nameWidth },
		...Array.from({ length: count - 1 }, () => ({ width: (contentWidth - nameWidth) / (count - 1), align: "right", headerAlign: "right" })),
	];
	// Total is bold. No bold setting on the others, so the total row stays bold.
	const section = (table) => {
		const countCells = (row) => table.counts.map((field) => ({ text: numberOrNotAvailable(row[field]), bold: field === "total" || undefined }));
		const rows = asArray(data[table.dataField]);
		return [
			spacer(16),
			{ height: 15, keepTogether: 22, cells: [block(0, contentWidth, table.title.toUpperCase(), { size: 9, bold: true })] },
			...tableRows({
				columns: columnsFor(table.headers.length, table.nameWidth),
				headerRows: [table.headers],
				rows: rows.length
					? [
							...rows.map((row) => ({ cells: [textOrNotAvailable(row[table.nameField]), ...countCells(row)] })),
							{ cells: ["Total", ...countCells(data[table.totalField] ?? {})], bold: true },
						]
					: [{ cells: [{ text: table.emptyText, span: table.headers.length, align: "center" }], minHeight: 28 }],
				fontSize: 8.5,
				headerFontSize: 8,
				minHeight: 20,
			}),
			...(table.note ? [spacer(4), textRow(10.4, contentWidth, table.note, { size: 8 })] : []),
		];
	};
	return {
		orientation: "portrait",
		margins,
		rows: [
			textRow(20.8, contentWidth, data.reportTitle ?? "Linen & Trolley Inventory", { size: 16, bold: true }),
			spacer(4),
			{ height: 11.7, cells: [block(0, contentWidth, `As at ${formatDateTime(data.generatedOn)}`, { size: 9 })] },
			ruleRow(contentWidth, 8),
			...INVENTORY_TABLES.flatMap(section),
		],
	};
}

// ---- collection order ----

const HEADER_GRAY = "FFD3D3D3";

// Excel has its own look here: gray header bars and compact rows instead of the PDF's rules
function collectionOrderLayout(data = {}) {
	const report = normalizeCollectionOrder(data);
	const { items, rewashItems } = report;
	const labels = REPORT_TEXT.collectionOrder;

	const margins = { top: 40, right: 40, bottom: 40, left: 40 };
	const contentWidth = PAGE_HEIGHT - margins.left - margins.right;
	const signatureWidth = 180;

	const section = (title, columns, rows) => [
		spacer(18),
		{ height: 18, keepTogether: 70, cells: [block(0, contentWidth, title, { size: 12, bold: true })] },
		spacer(6),
		...lineTableRows({
			width: contentWidth,
			columns,
			rows,
			emptyText: labels.noItems,
			fontSize: 9,
			lineHeight: 12,
			paddingVertical: 3,
			emptyHeight: 24,
			headerFill: HEADER_GRAY,
		}),
	];
	// Normal and rewash items share the same table
	const itemSection = (title, sectionItems) =>
		section(
			title,
			[
				{ label: labels.itemHeaders[0], weight: 0.4, align: "left" },
				{ label: labels.itemHeaders[1], weight: 0.25, align: "left" },
				{ label: labels.itemHeaders[2], weight: 0.1, align: "right" },
				{ label: labels.itemHeaders[3], weight: 0.25, align: "left" },
			],
			sectionItems.map(collectionItemCells),
		);
	const signatureTextRow = (text, bold) => textRow(14, signatureWidth, text, { size: 9, bold });

	return {
		orientation: "landscape",
		margins,
		rows: [
			fittedHeadingRow(`${report.reportTitle} - ${report.orderNumber}`, contentWidth, { maxSize: 20, minSize: 12, maxLines: 2 }),
			fittedHeadingRow(report.hotelName, contentWidth, { maxSize: 14, minSize: 9, maxLines: 2 }),
			textRow(14, contentWidth, `Generated On ${formatDateTime(report.generatedOn)}`, { size: 9 }),
			...section(
				labels.summary,
				labels.summaryHeaders.map((label) => ({ label, weight: 1 / 3, align: "center" })),
				[
					[
						formatSlashDateTime(report.createdDate),
						report.createdBy,
						formatOrNotAvailable(report.quantity, formatInteger),
					],
				],
			),
			// A table without rows is left out. If both are empty, Items shows "No items."
			...(items.length || !rewashItems.length ? itemSection(report.itemsTitle, items) : []),
			...(rewashItems.length ? itemSection(labels.rewashItems, rewashItems) : []),
			spacer(20),
			{
				height: 40,
				// The line, its label and the name stay on one page
				keepTogether: report.signatureName ? 72 : 58,
				cells: [block(0, signatureWidth, "", { borderBottom: {} })],
			},
			spacer(4),
			signatureTextRow(report.signatureLabel, false),
			...(report.signatureName ? [signatureTextRow(report.signatureName, true)] : []),
		],
	};
}

// ---- entry point ----

const layoutBuilders = {
	"delivery-order": (value) => deliveryOrderLayout(createDeliveryOrderData(value)),
	"billing": (value) => billingLayout(createSummaryReportData(value)),
	"daily-summary": (value) => dailyLayout(createDailyReportData(value)),
	"non-movement": (value) => nonMovementLayout(createNonMovementReportData(value)),
	"service-summary": (value) => serviceSummaryLayout(value),
	"movement-summary": (value) => movementSummaryLayout(createRewashReportData(value)),
	"weight-summary": (value) => weightSummaryLayout(createWeightSummaryReportData(value)),
	"qc": (value) => dayGridLayout(qcDayGrid(createQcReportData(value))),
	"linen-movement": (value) => dayGridLayout(linenMovementDayGrid(value)),
	"inventory": (value) => inventoryLayout(value),
	"collection-order": (value) => collectionOrderLayout(createCollectionOrderData(value)),
};

function createExcelLayout(reportType, value) {
	const buildLayout = layoutBuilders[reportType];
	if (!buildLayout) throw new Error("Invalid reportType");
	return buildLayout(value);
}

export async function exportExcel(reportType, value) {
	const buffer = await writeWorksheet(createExcelLayout(reportType, value)).xlsx.writeBuffer();
	return new Blob([buffer], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
}
