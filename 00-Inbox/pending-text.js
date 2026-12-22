// Applies the vault text in pending-text.json for every pull request that has merged, and keeps the rest.
// Run it in the vault: node 00-Inbox/pending-text.js 196 197 199   (the merged PR numbers)
const fs = require("fs")
const path = require("path")
const vault = path.join(__dirname, "..")
const listPath = path.join(__dirname, "pending-text.json")
const merged = new Set(process.argv.slice(2).map(Number))
const left = []
let done = 0
for (const edit of JSON.parse(fs.readFileSync(listPath, "utf8"))) {
	if (!edit.after_pr.every((pr) => merged.has(pr))) {
		left.push(edit)
		continue
	}
	const file = path.join(vault, edit.file)
	const raw = fs.readFileSync(file, "utf8")
	const text = raw.replace(/\r\n/g, "\n")
	const found = text.split(edit.old).length - 1
	if (found !== 1) {
		console.log(`NOT APPLIED, the text is there ${found} times: ${edit.file}: ${edit.old.slice(0, 80)}`)
		left.push(edit)
		continue
	}
	const next = text.replace(edit.old, () => edit.new)
	fs.writeFileSync(file, raw.includes("\r\n") ? next.replace(/\n/g, "\r\n") : next)
	done += 1
}
fs.writeFileSync(listPath, JSON.stringify(left, null, 1) + "\n")
console.log(`${done} applied, ${left.length} left`)
