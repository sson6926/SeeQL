import {ROOT_URL, v1HttpClient} from "@utils/http/httpClient.js";

const sessions = "/playground/sessions";
export const defaults = async () => (await v1HttpClient.get("/playground/defaults")).data;
export const list = async () => (await v1HttpClient.get(sessions)).data;
export const create = async (data) => (await v1HttpClient.post(sessions, data)).data;
export const destroy = (id) => v1HttpClient.delete(sessions + "/" + id);

export function quoteIdent(name, quoteChar = '"') {
    return quoteChar + String(name).replaceAll(quoteChar, quoteChar + quoteChar) + quoteChar;
}

export async function download(id, fallbackFilename = "playground.db") {
    const response = await v1HttpClient.get(sessions + "/" + id + "/export", {responseType: "blob"});
    const disposition = response.headers?.["content-disposition"] || "";
    const match = disposition.match(/filename="?([^";]+)"?/i);
    const link = document.createElement("a");
    link.href = URL.createObjectURL(response.data);
    link.download = match?.[1] || fallbackFilename;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 5000);
}

export async function connect(id) {
    const {data} = await v1HttpClient.post(sessions + "/" + id + "/ticket");
    const url = new URL(ROOT_URL + "/playground/ws/" + id, location.href);
    url.protocol = url.protocol === "https:" ? "wss:" : "ws:";
    const ws = new WebSocket(url);
    ws.onopen = () => ws.send(data);
    return ws;
}

export const examples = {
    shop: `SELECT o.id, c.name, p.name AS product,
       p.price * o.quantity AS total, o.status
FROM orders AS o
JOIN customers AS c ON c.id = o.customer_id
JOIN products AS p ON p.id = o.product_id
ORDER BY total DESC;`,
    office: `SELECT e.name, d.name AS department, e.salary
FROM employees AS e
JOIN departments AS d ON d.id = e.department_id
ORDER BY salary DESC;`,
    school: `SELECT s.name, c.title, g.score
FROM grades AS g
JOIN students AS s ON g.student_id = s.id
JOIN courses AS c ON g.course_id = c.id
ORDER BY g.score DESC;`,
    empty: `SELECT sqlite_version() AS version;`
};
