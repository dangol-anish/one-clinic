"use client";
import React, { useState } from "react";
import styled from "@emotion/styled";
import { useForm, Controller } from "react-hook-form";
import { FiSearch } from "react-icons/fi";
import BillImage from "@/public/dashboard/admin/bill/BillImage.svg";
import RecordImage from "@/public/dashboard/admin/bill/Record.svg";
import RecordImagePurple from "@/public/dashboard/admin/bill/RecordPurple.svg";
import PatientImage from "@/public/dashboard/admin/bill/RecordImage.svg";
import Image from "next/image";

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

  width: 80px;

  &:hover {
    background: white;
    color: var(--color-primary);
  }
`;

const Table = styled.div`
  width: 100%;
  border: 1px solid #eee;
  border-radius: 8px;
  overflow: hidden;
  margin-bottom: 1rem;
`;

const FormGroup = styled.div`
  margin-bottom: 1rem;
`;

const Row = styled.div`
  display: flex;
  gap: 1em;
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
  background: #ff4d4f;
  color: white;
  border: none;
  border-radius: 6px;
  padding: 0.3rem 0.6rem;
  font-size: 0.8rem;
  cursor: pointer;

  &:hover {
    background: #d9363e;
  }
`;

// --- in TableRow styling, adjust grid for 5 columns ---
const TableRow = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr 1fr; // extra column for Action
  border-bottom: 1px solid #eee;
  padding: 0.6rem;
  font-size: 0.9rem;
`;

const TableHeader = styled(TableRow)`
  background: #f8f8f8;
  font-weight: bold;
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

  const onSubmit = (data: InvoiceForm) => {
    console.log("Invoice submitted:", { cart, ...data, total });
  };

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
            <SearchInput placeholder="Search Procedure" />
          </SearchInputWrapper>
          <SearchButton type="button">Search</SearchButton>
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
        <h3>Invoice</h3>
        <Table>
          <TableHeader>
            <div>Item</div>
            <div>Qty</div>
            <div>Unit Price</div>
            <div>Amount</div>
            <div>Action</div>
          </TableHeader>

          {cart.map((c) => (
            <TableRow key={c.id}>
              <div>{c.name}</div>
              <div>{c.qty}</div>
              <div>{c.price}</div>
              <div>{c.qty * c.price}</div>
              <div>
                <RemoveBtn
                  type="button"
                  onClick={() =>
                    setCart((prev) => prev.filter((item) => item.id !== c.id))
                  }
                >
                  Remove
                </RemoveBtn>
              </div>
            </TableRow>
          ))}
        </Table>

        <form onSubmit={handleSubmit(onSubmit)}>
          <FormGroup>
            <Label>Received Amount</Label>
            <Controller
              name="receivedAmount"
              control={control}
              render={({ field }) => <Input type="number" {...field} />}
            />
          </FormGroup>

          <FormGroup>
            <Label>Discount</Label>
            <Controller
              name="discount"
              control={control}
              render={({ field }) => <Input type="number" {...field} />}
            />
          </FormGroup>

          <FormGroup>
            <Label>Payment Type</Label>
            <Controller
              name="paymentType"
              control={control}
              render={({ field }) => (
                <Select {...field}>
                  <option value="cash">Cash</option>
                  <option value="card">Card</option>
                  <option value="scan">Scan</option>
                </Select>
              )}
            />
          </FormGroup>

          <FormGroup>
            <Label>Note</Label>
            <Controller
              name="note"
              control={control}
              render={({ field }) => <TextArea rows={3} {...field} />}
            />
          </FormGroup>

          <SummaryBox>
            <p>Subtotal: Rs {subtotal}</p>
            <p>VAT (13%): Rs {vat}</p>
            <p>Discount: Rs {discount}</p>
            <p>
              <b>Total: Rs {total}</b>
            </p>
          </SummaryBox>

          <Footer>
            <CancelBtn type="button">Cancel</CancelBtn>
            <SaveBtn type="submit">Save</SaveBtn>
          </Footer>
        </form>
      </RightPanel>
    </Wrapper>
  );
};

export default Page;
