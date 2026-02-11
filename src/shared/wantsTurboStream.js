export function wantsTurboStream(req) {
  return (req.headers.accept || "").includes("text/vnd.turbo-stream.html");
}
