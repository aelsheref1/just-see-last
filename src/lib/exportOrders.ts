import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

export function exportOrdersToExcel(orders: any[]) {
  const data = orders.map((order) => ({
    "Order ID": order.id,
    "Customer": order.customer_name,
    "Phone": order.customer_phone,
    "Address": order.customer_address,
    "Total": order.total,
    "Status": order.status,
    "Date": new Date(order.created_at).toLocaleString(),
  }));

  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(workbook, worksheet, "Orders");

  const excelBuffer = XLSX.write(workbook, {
    bookType: "xlsx",
    type: "array",
  });

  const file = new Blob([excelBuffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });

  saveAs(file, "orders.xlsx");
}
