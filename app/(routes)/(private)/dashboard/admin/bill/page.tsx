"use client";
import React, { useEffect, useState } from "react";
import styled from "@emotion/styled";
import { useForm, Controller } from "react-hook-form";
import { FiSearch } from "react-icons/fi";
import BillImage from "@/public/dashboard/admin/bill/BillImage.svg";
import RecordImage from "@/public/dashboard/admin/bill/Record.svg";
import RecordImagePurple from "@/public/dashboard/admin/bill/RecordPurple.svg";
import PatientImage from "@/public/dashboard/admin/bill/RecordImage.svg";
import NoItemTable from "@/public/dashboard/admin/bill/NoItemTable.svg";
import RemoveIcon from "@/public/dashboard/admin/bill/Remove.svg";
import Image, { StaticImageData } from "next/image";
import { FaMoneyBillWave, FaCreditCard, FaQrcode } from "react-icons/fa";
import AddAppointmentSearchModal from "@/app/components/dashboard/admin/appointment/AddAppointmentSearchModal";
import QRModal from "@/app/components/dashboard/admin/bill/QRModal";
import RecentTransactionModal from "@/app/components/dashboard/admin/bill/RecentTransactionModal";
import { useRouter } from "next/navigation";
import CustomerPhoto from "@/public/dashboard/admin/bill/CustomerPhoto.svg";

type Item = {
  id: number;
  name: string;
  price: number;
  qty: number;
};

type InvoiceForm = {
  receivedAmount: number;
  discount: number;
  paymentType: string;
  note: string;
  category: string; // add here
};

const Wrapper = styled.div`
  display: flex;

  width: 90%;
  margin: 1em 0;
  gap: 1em;
`;

const LeftPanel = styled.div`
  width: 45%;
  display: flex;
  flex-direction: column;
  gap: 1em;
`;

const RightPanel = styled.div`
  width: 55%;
  display: flex;
  flex-direction: column;
  gap: 1em;
`;

const Tabs = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: center;
`;

const Tab = styled.button<{ active?: boolean }>`
  padding: 10px;
  border-radius: 12px;
  border: none;
  background: ${({ active }) => (active ? "var(--color-primary)" : "white")};
  color: ${({ active }) => (active ? "#fff" : "#000")};

  border: ${({ active }) =>
    active ? "1px solid var(--color-primary)" : "1px solid var(--stroke)"};
  cursor: pointer;
  width: 210px;
`;

const SearchWrapper = styled.div`
  display: flex;
  width: 100%;
`;

const SearchInputWrapper = styled.div`
  position: relative;
  flex: 1;
`;

const SearchInput = styled.input`
  width: 100%;
  padding: 0.6rem 1rem 0.6rem 2.5rem; // left padding for icon
  border: 1px solid #ccc;
  border-right: none; // remove border where button connects
  border-radius: 12px 0 0 12px;
  outline: none;
`;

const SearchIcon = styled(FiSearch)`
  position: absolute;
  left: 0.8rem;
  top: 50%;
  transform: translateY(-50%);
  font-size: 1.1rem;
  color: #aaa;
`;

const SearchButton = styled.button`
  background: var(--color-primary);
  color: white;
  border: none;
  padding: 0 1rem;
  border-radius: 0 12px 12px 0;
  cursor: pointer;
  font-size: 0.9rem;

  &:hover {
    opacity: 0.9;
  }
`;

const CardGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1rem;
  height: 500px; // fixed height
  overflow-y: auto; // vertical scroll when content exceeds height
  padding-right: 0.5rem; // optional, prevent scrollbar overlapping content
`;

const ImageContainer = styled.div`
  display: flex;
  justify-content: center;
  grid-template-columns: repeat(4, 1fr);
  gap: 1rem;
  height: 500px; // fixed height
  overflow-y: auto; // vertical scroll when content exceeds height
  padding-right: 0.5rem; // optional, prevent scrollbar overlapping content
  border-radius: 16px;
  border: 1px solid var(--stroke);
`;

const Card = styled.div<{ selected?: boolean }>`
  padding: 1rem;
  height: 140px;
  width: 130px;
  border-radius: 12px;
  border: 1px solid var(--Foundation-Violet-violet-50, #f2eff6);
  background: linear-gradient(180deg, #fff 0%, #f2eff6 100%);
  border: 1px solid
    ${({ selected }) => (selected ? "var(--color-primary)" : "#ddd")};
  border-radius: 12px;
  text-align: center;
  cursor: pointer;

  &:hover {
    border-color: var(--color-primary);
  }

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;

const AddButton = styled.button`
  background: var(--color-primary);
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  border: 1px solid var(--color-primary);
  height: 43px;
  width: 80px;

  &:hover {
    background: white;
    color: var(--color-primary);
  }
`;

const Table = styled.div`
  width: 100%;

  overflow: hidden;
  margin-bottom: 1rem;
`;

const FormGroup = styled.div`
  margin-bottom: 1rem;
`;

const FormGroupTransaction = styled.div`
  display: flex;
  align-items: center;
  gap: 2em;
`;
const Row = styled.div`
  display: flex;
  gap: 1em;
  align-items: center;
`;

const Header = styled.div`
  color: #000;
  text-align: center;
  font-family: Urbanist;
  font-size: 24px;
  font-style: normal;
  font-weight: 600;
  line-height: 140%; /* 33.6px */
`;

const Label = styled.label`
  display: block;
  font-size: 0.85rem;
  margin-bottom: 0.3rem;
`;

const Input = styled.input`
  width: 100%;
  padding: 0.6rem;
  border-radius: 8px;
  border: 1px solid #ccc;
`;

const Select = styled.select`
  flex: 1; /* take remaining space */
  padding: 0.6rem;
  border-radius: 8px;
  border: 1px solid #ccc;
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 0.6rem;
  border-radius: 8px;
  border: 1px solid #ccc;
`;

const SummaryBox = styled.div`
  margin-top: 1rem;
  font-size: 0.9rem;
`;

const Footer = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  margin-top: 2rem;
`;

const SaveBtn = styled.button`
  background: var(--color-primary);
  color: white;
  padding: 0.6rem 1.2rem;
  border: none;
  border-radius: 8px;
  cursor: pointer;
`;

const PatientRecord = styled.div``;
const PatientRecordTitle = styled.div``;

const CancelBtn = styled.button`
  background: #eee;
  padding: 0.6rem 1.2rem;
  border: none;
  border-radius: 8px;
  cursor: pointer;
`;

// --- add this styled button for actions ---
const RemoveBtn = styled.button`
  color: white;
  border: none;
  border-radius: 6px;
  padding: 0.3rem 0.6rem;
  font-size: 0.8rem;
  cursor: pointer;
`;

// --- in TableRow styling, adjust grid for 5 columns ---
const TableWrapper = styled.div`
  width: 100%;
  margin-bottom: 1rem;

  border-radius: 8px;

  display: flex;
  flex-direction: column;
`;

const LeftContainer = styled.div`
  width: 50%;
`;
const RightContainer = styled.div`
  width: 50%;
`;
const FullBox = styled.div`
  background: red;
  display: flex;
  gap: 1em;
`;

const TableBody = styled.div`
  height: 300px; // fixed height for scrollable area
  max-height: 300px;
  overflow-y: auto; // vertical scroll
  display: flex;
  flex-direction: column;

  /* optional: hide default scrollbar for aesthetics */
  &::-webkit-scrollbar {
    width: 6px;
  }
  &::-webkit-scrollbar-thumb {
    background-color: rgba(0, 0, 0, 0.2);
    border-radius: 3px;
  }
`;

const TableHeaderRow = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr 1fr; // Item, Qty, Unit Price, Amount, Action
  background: var(--color-secondary);
  font-weight: bold;
  padding: 0.6rem;
  border-bottom: 1px solid #ccc;
`;

const TableRow = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr 1fr;
  padding: 0.6rem;
  border-bottom: 1px solid #eee;

  height: 80px; /* fixed row height */
  min-height: 80px;

  /* center content vertically without stretching children */
  align-items: center;
`;

const QtyControl = styled.div`
  display: flex;
  align-items: center; /* vertical center inside its own height */
  gap: 0.3rem;
  width: 60px;
  height: auto; /* allow natural height */
  border: 1px solid var(--stroke);
  border-radius: 4px;
  padding: 0.2rem; /* optional, small padding */
`;

const ImageContainerTable = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
`;

const MinusButton = styled.button`
  color: red;
  border: none;
  border-radius: 4px;
  width: 24px;
  height: 24px;
  cursor: pointer;

  &:hover {
    opacity: 0.9;
  }
`;

const PlusButton = styled.button`
  color: green;
  border: none;
  border-radius: 4px;
  width: 24px;
  height: 24px;
  cursor: pointer;

  &:hover {
    opacity: 0.9;
  }
`;

const OutlineButton = styled.div`
  border: 1px solid var(--color-primary);
  color: var(--color-primary);
  border-radius: 8px;
  width: 250px;
  height: 40px;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const TableHeader = styled(TableRow)`
  background: var(--color-secondary);
  font-weight: bold;
`;

const TableRowContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
`;

const CardItemName = styled.div`
  font-weight: 400;
`;

const CardItemPrice = styled.div`
  color: var(--color-primary);
`;

const PatientRecordCarousel = styled.div`
  display: flex;
  gap: 1rem;
  overflow-x: auto;
  padding: 0.5rem 0;

  /* hide default scrollbar for aesthetics */
  &::-webkit-scrollbar {
    height: 6px;
  }
  &::-webkit-scrollbar-thumb {
    background-color: rgba(0, 0, 0, 0.2);
    border-radius: 3px;
  }
`;

const RecordBox = styled.div<{ selected?: boolean }>`
  flex: 0 0 150px;
  height: 100px;
  border-radius: 12px;

  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  cursor: pointer;
  flex-direction: column;
  background: ${({ selected }) =>
    selected ? "var(--foundation)" : "var(--color-secondary)"};
  border: ${({ selected }) =>
    selected
      ? "1px dashed var(--color-primary)"
      : "1px dashed var(--color-highlight)"};
`;

const tabItems = {
  Procedure: [
    { id: 1, name: "Botox", price: 3000, img: BillImage },
    { id: 2, name: "Hair Transplant", price: 3000, img: BillImage },
    { id: 3, name: "Vivace", price: 3000, img: BillImage },
    { id: 4, name: "Laser Resurfacing", price: 3500, img: BillImage },
    { id: 5, name: "Test", price: 2800, img: BillImage },
    { id: 6, name: "PRP Therapy", price: 3200, img: BillImage },
    { id: 7, name: "Chemical Peel", price: 2500, img: BillImage },
    { id: 8, name: "Dermal Fillers", price: 4000, img: BillImage },
    { id: 9, name: "Thread Lift", price: 3700, img: BillImage },
    { id: 10, name: "CoolSculpting", price: 5000, img: BillImage },
    { id: 11, name: "Ultherapy", price: 4500, img: BillImage },
    { id: 12, name: "RF Microneedling", price: 3000, img: BillImage },
    { id: 13, name: "Acne Scar Treatment", price: 2200, img: BillImage },
    { id: 14, name: "Tattoo Removal", price: 2800, img: BillImage },
    { id: 15, name: "Mole Removal", price: 1800, img: BillImage },
    { id: 16, name: "Skin Tightening", price: 3500, img: BillImage },
  ],

  Product: [
    { id: 17, name: "Skin Booster", price: 2000, img: BillImage },
    { id: 18, name: "Hydrafacial", price: 2500, img: BillImage },
    { id: 19, name: "Vitamin C Serum", price: 1800, img: BillImage },
    { id: 20, name: "Hyaluronic Acid", price: 2000, img: BillImage },
    { id: 21, name: "Retinol Cream", price: 2200, img: BillImage },
    { id: 22, name: "Collagen Supplements", price: 2300, img: BillImage },
    { id: 23, name: "Sunscreen", price: 1500, img: BillImage },
    { id: 24, name: "Anti-Aging Cream", price: 2800, img: BillImage },
    { id: 25, name: "Moisturizer", price: 1200, img: BillImage },
    { id: 26, name: "Face Cleanser", price: 1000, img: BillImage },
    { id: 27, name: "Exfoliating Scrub", price: 1300, img: BillImage },
    { id: 28, name: "Eye Cream", price: 1700, img: BillImage },
    { id: 29, name: "Lip Balm", price: 800, img: BillImage },
    { id: 30, name: "Face Mask", price: 1400, img: BillImage },
    { id: 31, name: "Body Lotion", price: 1600, img: BillImage },
    { id: 32, name: "Hair Serum", price: 1900, img: BillImage },
  ],

  "Lab Test": [
    { id: 33, name: "Blood Test", price: 1000, img: BillImage },
    { id: 34, name: "Allergy Test", price: 1500, img: BillImage },
    { id: 35, name: "Liver Function Test", price: 1800, img: BillImage },
    { id: 36, name: "Kidney Function Test", price: 2000, img: BillImage },
    { id: 37, name: "Thyroid Test", price: 1700, img: BillImage },
    { id: 38, name: "Diabetes Test", price: 1600, img: BillImage },
    { id: 39, name: "Cholesterol Test", price: 1500, img: BillImage },
    { id: 40, name: "Vitamin D Test", price: 1900, img: BillImage },
    { id: 41, name: "Vitamin B12 Test", price: 1700, img: BillImage },
    { id: 42, name: "Hormone Test", price: 2100, img: BillImage },
    { id: 43, name: "CBC Test", price: 1200, img: BillImage },
    { id: 44, name: "Urine Test", price: 1000, img: BillImage },
    { id: 45, name: "Stool Test", price: 1100, img: BillImage },
    { id: 46, name: "Infection Panel", price: 2200, img: BillImage },
    { id: 47, name: "COVID-19 Test", price: 1500, img: BillImage },
    { id: 48, name: "X-Ray", price: 2500, img: BillImage },
  ],
};

const TransactionContainer = styled.div`
  display: flex;
  gap: 2rem;
  margin-top: 1rem;
`;

const TransactionLeft = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const TransactionRight = styled.div`
  width: 300px;
  background: #f8f7fc;
  padding: 1.5rem;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const TransactionRow = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const TransactionCol = styled.div`
  display: flex;

  flex-direction: column;
  gap: 1rem;
`;

const TransactionLabel = styled.label`
  min-width: 120px;
  font-size: 0.9rem;
  color: var(--text-primary);
`;

const TransactionInput = styled.input`
  flex: 1;
  padding: 8px 10px;
  border: 1px solid var(--stroke);
  border-radius: 12px;
  font-size: 0.9rem;
`;

const PaymentTypeContainer = styled.div`
  display: flex;
  gap: 0.5rem;
  flex: 1;
`;

const PaymentButton = styled.button<{ active?: boolean }>`
  flex: 1;
  padding: 0.8rem 1rem;
  border: 1px solid var(--color-primary);
  background: ${({ active }) => (active ? "var(--foundation)" : "white")};
  color: ${({ active }) => (active ? "var(--color-primary)" : "#666")};
  border-radius: 8px;
  cursor: pointer;
  font-size: 0.85rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;

  &:hover {
    border-color: var(--color-primary);
  }
`;

const NoteTextArea = styled.textarea`
  width: 100%;
  padding: 0.8rem;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  font-size: 0.9rem;
  resize: vertical;
  min-height: 80px;
`;

const SummaryRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.9rem;
`;

const SummaryLabel = styled.span`
  color: var(--text-primary);
`;

const SummaryValue = styled.span`
  font-weight: 500;
  color: var(--text-primary);
`;

// Updated VAT Row with light styling
const VATRow = styled(SummaryRow)`
  align-items: center;

  border-radius: 8px;
  margin: 0.5rem 0;
`;

const VATCheckbox = styled.input`
  appearance: none;
  width: 18px;
  height: 18px;
  border: 2px solid var(--color-primary);
  border-radius: 3px;
  background: white;
  margin-right: 0.8rem;
  position: relative;
  cursor: pointer;

  &:checked {
    background: var(--color-primary);
    border-color: var(--color-primary);
  }

  &:checked::after {
    content: "✓";
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    color: white;
    font-size: 12px;
    font-weight: bold;
  }
`;

const VATLabel = styled(SummaryLabel)`
  color: var(--text-primary);
`;

const VATValue = styled(SummaryValue)`
  color: var(--text-primary);
`;

const TotalRow = styled(SummaryRow)`
  font-size: 1.1rem;
  font-weight: 600;
  padding-top: 1rem;
  border-top: 1px solid #e0e0e0;
  margin-top: 1rem;
`;

// Updated Discount Row with light styling
const DiscountRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;

  border-radius: 8px;
  margin: 0.5rem 0;
`;

const DiscountLabel = styled(SummaryLabel)`
  color: var(--text-primary);
`;

const DiscountInputWrapper = styled.div`
  position: relative;
  width: 50%;
`;

const DiscountInput = styled.input`
  width: 100%;
  padding: 0.4rem 50px 0.4rem 0.6rem; // leave space for button on right
  border: 1px solid var(--stroke);
  border-radius: 6px;
  text-align: right; // keep number aligned right
  font-size: 0.85rem;
  background: white;
  color: var(--color-primary);
  box-sizing: border-box;
`;

const DiscountToggleButton = styled.button`
  position: absolute;
  top: 0;
  right: 0;
  width: 50px;
  height: 100%;
  border: none;
  background: var(--color-primary);
  color: white;
  border-radius: 0 6px 6px 0;
  font-size: 0.85rem;
  cursor: pointer;

  &:hover {
    opacity: 0.8;
  }
`;

const PercentageButton = styled.button`
  background: var(--color-primary);
  color: white;
  border: none;
  border-radius: 6px;
  padding: 0.4rem 0.8rem;
  font-size: 0.8rem;
  margin-left: 0.5rem;
  cursor: pointer;
  font-weight: 500;

  &:hover {
    background: #7a6fa3;
  }
`;

const FooterButtons = styled.div`
  display: flex;
  justify-content: space-between; // spread buttons
  gap: 1rem;
  margin-top: 2rem;
  padding-top: 1rem;
`;

const CancelButton = styled.button`
  flex: 1; // take full available space
  background: white;

  padding: 10px 16px;
  border-radius: 16px;
  cursor: pointer;
  font-size: 0.9rem;
  border: 1px solid var(--color-primary);
  &:hover {
    background: var(--color-primary);
    color: white;
  }
`;

const SaveButton = styled.button`
  flex: 1; // take full available space
  background: var(--color-primary);
  color: white;

  border: 1px solid var(--color-primary);

  border-radius: 16px;
  cursor: pointer;
  font-size: 0.9rem;

  &:hover {
    background: white;
    color: var(--color-primary);
  }
`;

const Page = () => {
  const [activeTab, setActiveTab] =
    useState<keyof typeof tabItems>("Procedure");
  const [selected, setSelected] = useState<Item[]>([]);
  const [cart, setCart] = useState<Item[]>([]);
  const { control, handleSubmit, watch } = useForm<InvoiceForm>({
    defaultValues: {
      receivedAmount: 0,
      discount: 0,
      paymentType: "cash",
      note: "",
      category: "procedure", // default for dropdown
    },
  });
  const [activePatient, setActivePatient] = useState<number | null>(null);

  // toggle card selection
  const toggleSelect = (item: { id: number; name: string; price: number }) => {
    setSelected((prev) => {
      const exists = prev.find((p) => p.id === item.id);
      if (exists) {
        return prev.filter((p) => p.id !== item.id);
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  // commit selected items to cart
  const handleAdd = () => {
    setCart((prev) => {
      const updated = [...prev];
      selected.forEach((s) => {
        const exists = updated.find((p) => p.id === s.id);
        if (exists) {
          exists.qty += 1;
        } else {
          updated.push({ ...s });
        }
      });
      return updated;
    });
    setSelected([]); // clear after adding
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const vat = subtotal * 0.13;
  const discount = watch("discount");
  const total = subtotal + vat - (discount || 0);
  const [paymentType, setPaymentType] = useState("cash");
  const [vatEnabled, setVatEnabled] = useState(true);
  const [isPercentage, setIsPercentage] = useState(true);
  const [isAddAppointmentModalOpen, setIsAddAppointmentModalOpen] =
    useState(false);
  const [isQRModalOpen, setIsQRModalOpen] = useState(false);

  const onSubmit = (data: InvoiceForm) => {
    console.log("Invoice submitted:", { cart, ...data, total });
  };

  interface TransactionItem {
    name: string;
    qty: number;
    price: number;
    tag: "Product" | "Procedure" | "LabTest";
  }

  interface Transaction {
    id: number;
    transactionId: string;
    customerPhoto: string | StaticImageData;
    customer: string;
    date: string;
    time: string;
    totalCharge: number;
    discountAmount: number;
    collectionCharge: number;
    items: TransactionItem[];
  }

  const [isRecentModalOpen, setIsRecentModalOpen] = useState(false);
  const recentTransactions: Transaction[] = [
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
      items: [{ name: "Blood Test", qty: 1, price: 3000, tag: "LabTest" }],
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

  const router = useRouter();

  const [transaction, setTransaction] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTransaction = async (id: number) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/transaction/${id}`); // relative URL
      if (!res.ok) {
        const text = await res.text();
        throw new Error(`Fetch failed: ${res.status} ${text}`);
      }
      const data = await res.json();
      setTransaction(data);
      setCart(data.items || []); // prefill cart
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to fetch transaction");
    } finally {
      setLoading(false);
    }
  };

  const handleSelectTransaction = (id: number) => {
    setIsRecentModalOpen(false);
    router.push(`bill/transaction/${id}`); // Next.js navigation
  };

  useEffect(() => {
    if (paymentType === "scan") {
      setIsQRModalOpen(true);
    } else {
      setIsQRModalOpen(false);
    }
  }, [paymentType]);

  return (
    <Wrapper>
      {/* Left */}
      <LeftPanel>
        <Tabs>
          {Object.keys(tabItems).map((tab) => (
            <Tab
              key={tab}
              active={activeTab === tab}
              onClick={() => setActiveTab(tab as keyof typeof tabItems)}
            >
              {tab}
            </Tab>
          ))}
        </Tabs>

        <SearchWrapper>
          <SearchInputWrapper>
            <SearchIcon />
            <SearchInput
              placeholder="Search Procedure"
              onClick={() => setIsAddAppointmentModalOpen(true)}
              readOnly
            />
          </SearchInputWrapper>
          <SearchButton
            type="button"
            onClick={() => setIsAddAppointmentModalOpen(true)}
          >
            Search
          </SearchButton>
        </SearchWrapper>

        <FormGroup>
          <Label>Select Category</Label>
          <Row>
            <Controller
              name="category"
              control={control}
              render={({ field }) => (
                <Select {...field}>
                  <option value="procedure">Procedure</option>
                  <option value="product">Product</option>
                  <option value="lab">Lab Test</option>
                </Select>
              )}
            />
            <AddButton onClick={handleAdd}>Add</AddButton>
          </Row>
        </FormGroup>
        {activePatient === null ? (
          <CardGrid>
            {tabItems[activeTab].map((item) => (
              <Card
                key={item.id}
                selected={!!selected.find((s) => s.id === item.id)}
                onClick={() => toggleSelect(item)}
              >
                <Image
                  src={item.img}
                  alt={item.name}
                  width={40}
                  height={40}
                  style={{ borderRadius: "8px", marginBottom: "0.5rem" }}
                />
                <CardItemName>{item.name}</CardItemName>
                <CardItemPrice>Rs {item.price}</CardItemPrice>
              </Card>
            ))}
          </CardGrid>
        ) : (
          <ImageContainer>
            <Image
              src={PatientImage}
              alt="Patient"
              width={500}
              height={500}
              style={{ borderRadius: "12px" }}
            />
          </ImageContainer>
        )}

        <PatientRecord>
          <Label>Patient Record</Label>
          <PatientRecordCarousel>
            {Array.from({ length: 10 }).map((_, idx) => (
              <RecordBox
                key={idx}
                selected={activePatient === idx} // <-- pass as prop
                onClick={() =>
                  setActivePatient((prev) => (prev === idx ? null : idx))
                }
              >
                {activePatient === idx ? (
                  <Image
                    src={RecordImagePurple}
                    height={30}
                    width={30}
                    alt="Record"
                  />
                ) : (
                  <Image
                    src={RecordImage}
                    height={30}
                    width={30}
                    alt="Record"
                  />
                )}
                Record
              </RecordBox>
            ))}
          </PatientRecordCarousel>
        </PatientRecord>
      </LeftPanel>

      {/* Right */}
      <RightPanel>
        <Row>
          <Header>Invoice</Header>
          <SearchWrapper>
            <SearchInputWrapper>
              <SearchIcon />
              <SearchInput
                placeholder="Search Procedure"
                onClick={() => setIsAddAppointmentModalOpen(true)}
                readOnly
              />
            </SearchInputWrapper>
            <SearchButton
              type="button"
              onClick={() => setIsAddAppointmentModalOpen(true)}
            >
              Search
            </SearchButton>
          </SearchWrapper>
          <OutlineButton onClick={() => setIsRecentModalOpen(true)}>
            Recent Transaction
          </OutlineButton>
        </Row>

        <TableWrapper>
          <TableHeaderRow>
            <div>Item</div>
            <div>Qty</div>
            <div>Unit Price</div>
            <div>Amount</div>
            <div>Action</div>
          </TableHeaderRow>
          <TableBody>
            {cart.length === 0 ? (
              <div
                style={{
                  gridColumn: "1 / -1",
                  display: "flex",
                  justifyContent: "center",
                  padding: "2rem 0",
                  alignItems: "center",
                  height: "400px",
                }}
              >
                <Image
                  src={NoItemTable}
                  alt="No Items"
                  width={150}
                  height={150}
                />
              </div>
            ) : (
              cart.map((c) => (
                <TableRow key={c.id}>
                  <div>{c.name}</div>

                  <QtyControl>
                    <MinusButton
                      type="button"
                      onClick={() =>
                        setCart((prev) =>
                          prev.map((item) =>
                            item.id === c.id
                              ? {
                                  ...item,
                                  qty: item.qty > 1 ? item.qty - 1 : 1,
                                }
                              : item
                          )
                        )
                      }
                    >
                      -
                    </MinusButton>
                    <span>{c.qty}</span>
                    <PlusButton
                      type="button"
                      onClick={() =>
                        setCart((prev) =>
                          prev.map((item) =>
                            item.id === c.id
                              ? { ...item, qty: item.qty + 1 }
                              : item
                          )
                        )
                      }
                    >
                      +
                    </PlusButton>
                  </QtyControl>

                  <div>Rs {c.price}</div>
                  <div>Rs {c.qty * c.price}</div>
                  <div>
                    <RemoveBtn
                      type="button"
                      onClick={() =>
                        setCart((prev) =>
                          prev.filter((item) => item.id !== c.id)
                        )
                      }
                    >
                      <Image
                        src={RemoveIcon}
                        height={24}
                        width={24}
                        alt="Remove"
                      />
                    </RemoveBtn>
                  </div>
                </TableRow>
              ))
            )}
          </TableBody>
        </TableWrapper>

        <form onSubmit={handleSubmit(onSubmit)}>
          <TransactionContainer>
            <TransactionLeft>
              <TransactionRow>
                <TransactionLabel>Received Amount :</TransactionLabel>
                <Controller
                  name="receivedAmount"
                  control={control}
                  render={({ field }) => (
                    <TransactionInput
                      type="number"
                      placeholder="0"
                      {...field}
                    />
                  )}
                />
              </TransactionRow>

              <TransactionRow>
                <TransactionLabel>Change Amount :</TransactionLabel>
                <Controller
                  name="receivedAmount"
                  control={control}
                  render={({ field }) => (
                    <TransactionInput
                      type="number"
                      placeholder="0"
                      {...field}
                    />
                  )}
                />
              </TransactionRow>

              <TransactionCol>
                <TransactionLabel>Payment Type :</TransactionLabel>
                <PaymentTypeContainer>
                  <PaymentButton
                    type="button"
                    active={paymentType === "cash"}
                    onClick={() => setPaymentType("cash")}
                  >
                    <FaMoneyBillWave /> Cash
                  </PaymentButton>

                  <PaymentButton
                    type="button"
                    active={paymentType === "card"}
                    onClick={() => setPaymentType("card")}
                  >
                    <FaCreditCard /> Card
                  </PaymentButton>

                  <PaymentButton
                    type="button"
                    active={paymentType === "scan"}
                    onClick={() => setPaymentType("scan")}
                  >
                    <FaQrcode /> Scan
                  </PaymentButton>
                </PaymentTypeContainer>
              </TransactionCol>

              <div>
                <TransactionLabel
                  style={{ marginBottom: "0.5rem", display: "block" }}
                >
                  Note :
                </TransactionLabel>
                <Controller
                  name="note"
                  control={control}
                  render={({ field }) => (
                    <NoteTextArea placeholder="Type Note..." {...field} />
                  )}
                />
              </div>
            </TransactionLeft>

            <TransactionRight>
              <SummaryRow>
                <SummaryLabel>Sub Total:</SummaryLabel>
                <SummaryValue>Rs.{subtotal.toLocaleString()}</SummaryValue>
              </SummaryRow>

              <VATRow>
                <div style={{ display: "flex", alignItems: "center" }}>
                  <VATCheckbox
                    type="checkbox"
                    checked={vatEnabled}
                    onChange={(e) => setVatEnabled(e.target.checked)}
                  />
                  <VATLabel>VAT 13%</VATLabel>
                </div>
                <VATValue>
                  {vatEnabled ? (subtotal * 0.13).toFixed(2) : "0.00"}
                </VATValue>
              </VATRow>

              <DiscountRow>
                <DiscountLabel>Discount</DiscountLabel>
                <DiscountInputWrapper>
                  <Controller
                    name="discount"
                    control={control}
                    render={({ field }) => (
                      <DiscountInput
                        type="number"
                        placeholder={isPercentage ? "0%" : "0.00"}
                        {...field}
                      />
                    )}
                  />
                  <DiscountToggleButton
                    type="button"
                    onClick={() => setIsPercentage((prev) => !prev)}
                  >
                    {isPercentage ? "%" : "Rs"}
                  </DiscountToggleButton>
                </DiscountInputWrapper>
              </DiscountRow>

              <TotalRow>
                <SummaryLabel>Total Amount</SummaryLabel>
                <SummaryValue>
                  Rs.
                  {Math.max(
                    0,
                    subtotal +
                      (vatEnabled ? subtotal * 0.13 : 0) -
                      (discount || 0)
                  ).toLocaleString()}
                </SummaryValue>
              </TotalRow>
            </TransactionRight>
          </TransactionContainer>
          <FooterButtons>
            <CancelButton type="button">Cancel</CancelButton>
            <SaveButton type="submit">Save</SaveButton>
          </FooterButtons>
        </form>
      </RightPanel>
      {isAddAppointmentModalOpen && (
        <AddAppointmentSearchModal
          onClose={() => setIsAddAppointmentModalOpen(false)}
          onOpenAddPatient={() => console.log("Open Add Patient Modal")}
          onOpenAddAppointment={() => console.log("Open Add Appointment Modal")}
        />
      )}
      {isQRModalOpen && (
        <QRModal
          qrSrc="/path-to-your-qr-code.png"
          onClose={() => setPaymentType("cash")} // reset tab
        />
      )}
      {isRecentModalOpen && (
        <RecentTransactionModal
          transactions={recentTransactions}
          onClose={() => setIsRecentModalOpen(false)}
          onSelectTransaction={handleSelectTransaction}
        />
      )}
    </Wrapper>
  );
};

export default Page;
