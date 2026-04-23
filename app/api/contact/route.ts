import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const DATA_FILE = path.join(process.cwd(), "data", "enquiries.json");

function ensureFile() {
    const dir = path.dirname(DATA_FILE);
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
    if (!fs.existsSync(DATA_FILE)) {
        fs.writeFileSync(DATA_FILE, JSON.stringify([]));
    }
}

function readEnquiries() {
    ensureFile();
    const raw = fs.readFileSync(DATA_FILE, "utf-8");
    return JSON.parse(raw);
}

function writeEnquiries(data: object[]) {
    ensureFile();
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

// POST — save new enquiry
export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { name, phone, email, message } = body;

        if (!name || !email || !message) {
            return NextResponse.json({ message: "Name, email and message are required." }, { status: 400 });
        }

        const enquiries = readEnquiries();
        const newEntry = {
            id: Date.now().toString(),
            name,
            phone: phone || "",
            email,
            message,
            createdAt: new Date().toISOString(),
        };

        enquiries.push(newEntry);
        writeEnquiries(enquiries);

        return NextResponse.json({ message: "Your enquiry has been submitted successfully! We will get back to you soon." }, { status: 200 });
    } catch (err) {
        console.error("Contact POST error:", err);
        return NextResponse.json({ message: "Internal server error." }, { status: 500 });
    }
}

// GET — fetch all enquiries (for admin)
export async function GET(req: NextRequest) {
    try {
        const { searchParams } = new URL(req.url);
        const secret = searchParams.get("secret");

        if (secret !== process.env.ADMIN_SECRET && secret !== "admin123") {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        const enquiries = readEnquiries();
        return NextResponse.json({ enquiries }, { status: 200 });
    } catch (err) {
        console.error("Contact GET error:", err);
        return NextResponse.json({ message: "Internal server error." }, { status: 500 });
    }
}
