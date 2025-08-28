import { NextRequest, NextResponse } from "next/server";
import CustomerPhoto from "@/public/dashboard/admin/bill/CustomerPhoto.svg";

const mockTransactions = [
  {
    id: 1,
    transactionId: "#123456",
    customerPhoto: CustomerPhoto,
    customer: "John Doe",
    date: "Mon 3rd Feb 2025",
    time: "12:45 pm",
    totalCharge: 5000,
    discountAmount: 50,
    collectionCharge: 100,
    items: [
      { name: "Botox", qty: 1, price: 3000, tag: "Procedure" },
      { name: "Consultation", qty: 1, price: 2000, tag: "Product" },
    ],
  },
  {
    id: 2,
    transactionId: "#123457",
    customerPhoto: CustomerPhoto,
    customer: "Jane Smith",
    date: "Tue 4th Feb 2025",
    time: "10:30 am",
    totalCharge: 7000,
    discountAmount: 100,
    collectionCharge: 150,
    items: [
      { name: "Blood Test", qty: 1, price: 3000, tag: "LabTest" },
      { name: "Skin Therapy", qty: 1, price: 4000, tag: "Procedure" },
    ],
  },
  {
    id: 3,
    transactionId: "#123458",
    customerPhoto: CustomerPhoto,
    customer: "Michael Johnson",
    date: "Wed 5th Feb 2025",
    time: "2:15 pm",
    totalCharge: 4500,
    discountAmount: 0,
    collectionCharge: 50,
    items: [
      { name: "Vitamin Supplements", qty: 2, price: 2000, tag: "Product" },
      { name: "Consultation", qty: 1, price: 2500, tag: "Procedure" },
    ],
  },
  {
    id: 4,
    transactionId: "#123459",
    customerPhoto: CustomerPhoto,
    customer: "Emily Davis",
    date: "Thu 6th Feb 2025",
    time: "11:00 am",
    totalCharge: 6000,
    discountAmount: 200,
    collectionCharge: 100,
    items: [
      { name: "X-Ray", qty: 1, price: 3000, tag: "LabTest" },
      { name: "Facial Treatment", qty: 1, price: 3000, tag: "Procedure" },
    ],
  },
  {
    id: 5,
    transactionId: "#123460",
    customerPhoto: CustomerPhoto,
    customer: "David Wilson",
    date: "Fri 7th Feb 2025",
    time: "1:45 pm",
    totalCharge: 3500,
    discountAmount: 0,
    collectionCharge: 50,
    items: [
      { name: "Pain Relief Cream", qty: 1, price: 1500, tag: "Product" },
      { name: "Physiotherapy", qty: 1, price: 2000, tag: "Procedure" },
    ],
  },
  {
    id: 6,
    transactionId: "#123461",
    customerPhoto: CustomerPhoto,
    customer: "Sophia Martinez",
    date: "Sat 8th Feb 2025",
    time: "9:30 am",
    totalCharge: 8000,
    discountAmount: 150,
    collectionCharge: 200,
    items: [
      { name: "MRI Scan", qty: 1, price: 5000, tag: "LabTest" },
      { name: "Laser Treatment", qty: 1, price: 3000, tag: "Procedure" },
    ],
  },
  {
    id: 7,
    transactionId: "#123462",
    customerPhoto: CustomerPhoto,
    customer: "James Brown",
    date: "Sun 9th Feb 2025",
    time: "3:00 pm",
    totalCharge: 4000,
    discountAmount: 50,
    collectionCharge: 100,
    items: [
      { name: "Face Cream", qty: 2, price: 2000, tag: "Product" },
      { name: "Consultation", qty: 1, price: 2000, tag: "Procedure" },
    ],
  },
  {
    id: 8,
    transactionId: "#123463",
    customerPhoto: CustomerPhoto,
    customer: "Olivia Lee",
    date: "Mon 10th Feb 2025",
    time: "12:00 pm",
    totalCharge: 5500,
    discountAmount: 0,
    collectionCharge: 100,
    items: [
      { name: "Blood Test", qty: 1, price: 2500, tag: "LabTest" },
      { name: "Vitamin Supplements", qty: 1, price: 3000, tag: "Product" },
    ],
  },
  {
    id: 9,
    transactionId: "#123464",
    customerPhoto: CustomerPhoto,
    customer: "William Taylor",
    date: "Tue 11th Feb 2025",
    time: "4:30 pm",
    totalCharge: 3000,
    discountAmount: 0,
    collectionCharge: 50,
    items: [
      { name: "Consultation", qty: 1, price: 2000, tag: "Procedure" },
      { name: "Pain Relief Pills", qty: 2, price: 1000, tag: "Product" },
    ],
  },
  {
    id: 10,
    transactionId: "#123465",
    customerPhoto: CustomerPhoto,
    customer: "Emma White",
    date: "Wed 12th Feb 2025",
    time: "11:15 am",
    totalCharge: 7500,
    discountAmount: 200,
    collectionCharge: 150,
    items: [
      { name: "CT Scan", qty: 1, price: 5000, tag: "LabTest" },
      { name: "Skin Therapy", qty: 1, price: 2500, tag: "Procedure" },
    ],
  },
];

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  // Await the params to access the id
  const { id } = await params;
  const transactionId = parseInt(id, 10);

  if (isNaN(transactionId)) {
    return NextResponse.json(
      { error: "Invalid transaction ID" },
      { status: 400 }
    );
  }

  const transaction = mockTransactions.find((t) => t.id === transactionId);

  if (!transaction) {
    return NextResponse.json(
      { error: "Transaction not found" },
      { status: 404 }
    );
  }

  return NextResponse.json(transaction);
}
