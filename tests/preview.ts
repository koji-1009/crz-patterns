import { join } from "node:path";
import { tmpdir } from "node:os";

export const PORT = 4321;
export const BASE_URL = `http://127.0.0.1:${PORT}/crz-patterns/`;
export const PREVIEW_URL = BASE_URL;
// The root target is base itself, what route([]) returns: a relative "" or "./"
// reaches it only by accident of the trailing "/" (crz: testing.md).
export const ROOT = "/crz-patterns/";
export const PID_FILE = join(tmpdir(), "crz-patterns-preview.pid");
