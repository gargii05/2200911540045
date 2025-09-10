import { v4 as uuidv4 } from 'uuid';


export function generateCode(existingCodes = new Set()) {
for (let i = 0; i < 20; i++) {
const candidate = uuidv4().replace(/-/g, '').substring(0, 8);
if (!existingCodes.has(candidate)) return candidate;
}
return Date.now().toString(36).slice(-8);
}


export function isValidShortcode(code) {
if (!code) return false;
return /^[A-Za-z0-9_-]{3,16}$/.test(code);
}