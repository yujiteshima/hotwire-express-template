let nextId = 3;
let comments = [
  { id: 1, body: "Hello Hotwire 👋" },
  { id: 2, body: "Open the modal to edit me!" },
];

export function listComments() {
  return comments.slice();
}

export function countComments() {
  return comments.length;
}

export function createComment(body) {
  const c = { id: nextId++, body };
  comments.push(c);
  return c;
}

export function findComment(id) {
  return comments.find((c) => c.id === Number(id)) || null;
}

export function updateComment(id, body) {
  const c = findComment(id);
  if (!c) return null;
  c.body = body;
  return c;
}

export function deleteComment(id) {
  const idx = comments.findIndex((c) => c.id === Number(id));
  if (idx === -1) return false;
  comments.splice(idx, 1);
  return true;
}
