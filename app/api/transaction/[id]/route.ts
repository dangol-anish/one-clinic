import { NextRequest, NextResponse } from "next/server";

// Mock data - replace with your database call
const mockTransactions = [
  {
    id: 1,
    customer: "John Doe",
    date: "2025-08-28",
    total: 5000,
    items: [
      { name: "Botox", qty: 1, price: 3000 },
      { name: "Consultation", qty: 1, price: 2000 },
    ],
  },
  {
    id: 2,
    customer: "Jane Doe",
    date: "2025-08-27",
    total: 3200,
    items: [{ name: "Hair Transplant", qty: 1, price: 3200 }],
  },
  {
    id: 3,
    customer: "Alice",
    date: "2025-08-26",
    total: 4500,
    items: [
      { name: "Vivace", qty: 1, price: 3000 },
      { name: "Skin Booster", qty: 1, price: 1500 },
    ],
  },
];

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const id = parseInt(params.id);

  // Find transaction by ID
  const transaction = mockTransactions.find((t) => t.id === id);

  if (!transaction) {
    return NextResponse.json(
      { error: "Transaction not found" },
      { status: 404 }
    );
  }

  return NextResponse.json(transaction);
}
