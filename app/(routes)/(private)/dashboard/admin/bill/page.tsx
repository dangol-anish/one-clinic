"use client";
import React, { useEffect, useState, useMemo } from "react";
import { useForm, Controller } from "react-hook-form";
import { FaMoneyBillWave, FaCreditCard, FaQrcode } from "react-icons/fa";
import BillImage from "@/public/dashboard/admin/bill/BillImage.svg";
import RecordImage from "@/public/dashboard/admin/bill/Record.svg";
import RecordImagePurple from "@/public/dashboard/admin/bill/RecordPurple.svg";
import PatientImage from "@/public/dashboard/admin/bill/RecordImage.svg";
import NoItemTable from "@/public/dashboard/admin/bill/NoItemTable.svg";
import RemoveIcon from "@/public/dashboard/admin/bill/Remove.svg";
import Image, { StaticImageData } from "next/image";
import BillPatientSearchModal, {
  Patient,
} from "@/app/components/dashboard/admin/bill/BillPatientSearchModal";
import QRModal from "@/app/components/dashboard/admin/bill/QRModal";
import RecentTransactionModal from "@/app/components/dashboard/admin/bill/RecentTransactionModal";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { RootState } from "@/app/store/store";
import {
  createTransaction, // Added
  getAllServices,
  getBillablePatients,
  getTransactionSummary,
} from "@/app/services/billingService";
import { getAvatarSrc } from "@/app/utils/imageUtils";
import CustomerPhoto from "@/public/dashboard/admin/bill/CustomerPhoto.svg";
import * as S from "./BillPage.styles";
import { truncateText } from "@/app/utils/truncateText";
import { toast } from "react-toastify"; // Added

type Item = {
  id: number;
  name: string;
  price: number;
  qty: number;
  displayImage?: string;
  img?: StaticImageData;
};

type InvoiceForm = {
  receivedAmount: number;
  discount: number;
  paymentType: string;
  note: string;
  category: string;
};

type TransactionItem = {
  name: string;
  qty: number;
  price: number;
  tag: "Product" | "Procedure" | "LabTest";
};

type Transaction = {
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
};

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

const Page = () => {
  const [activeTab, setActiveTab] = useState<string>("");
  const [selected, setSelected] = useState<Item[]>([]);
  const [cart, setCart] = useState<Item[]>([]);
  const [paymentType, setPaymentType] = useState("cash");
  const [vatEnabled, setVatEnabled] = useState(true);
  const [isPercentage, setIsPercentage] = useState(true);
  const [isAddAppointmentModalOpen, setIsAddAppointmentModalOpen] =
    useState(false);

  const handlePatientSearchClick = async () => {
    setIsAddAppointmentModalOpen(true);
    if (clinicId) {
      try {
        const patientsData = await getBillablePatients(clinicId.toString());
        if (patientsData?.data?.success) {
          setBillablePatients(patientsData.data.data);
        }
        console.log("Billable Patients Data:", patientsData);
      } catch (error) {
        console.error("Error fetching billable patients:", error);
      }
    } else {
      console.log("Clinic ID not found, cannot fetch patients.");
    }
  };

  const [isQRModalOpen, setIsQRModalOpen] = useState(false);
  const [isRecentModalOpen, setIsRecentModalOpen] = useState(false);
  const [activePatient, setActivePatient] = useState<number | null>(null);
  const [services, setServices] = useState<any[]>([]);
  const [transaction, setTransaction] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [serviceSearchQuery, setServiceSearchQuery] = useState("");
  const [billablePatients, setBillablePatients] = useState<any[]>([]);
  const [transactionSummaryData, setTransactionSummaryData] = useState<any[]>(
    []
  );

  const { control, handleSubmit, watch, setValue } = useForm<InvoiceForm>({
    defaultValues: {
      receivedAmount: 0,
      discount: 0,
      paymentType: "cash",
      note: "",
      category: "procedure",
    },
  });

  const router = useRouter();
  const clinicId = useSelector(
    (state: RootState) => state.clinic.clinic?.data.id
  );

  const serviceTypeMap: Record<string, string> = {
    PROCEDURE: "Procedure",
    PRODUCT: "Product",
    LAB_TEST: "Lab Test",
  };

  const tabToDropdown: Record<string, string> = {
    Procedure: "procedure",
    Product: "product",
    "Lab Test": "lab",
  };

  const dropdownToTab: Record<string, string> = {
    procedure: "Procedure",
    product: "Product",
    lab: "Lab Test",
  };

  const groupedServices = useMemo(() => {
    return services.reduce((acc, service) => {
      const serviceType = serviceTypeMap[service.type];
      if (!serviceType) return acc;
      if (!acc[serviceType]) {
        acc[serviceType] = [];
      }
      acc[serviceType].push(service);
      return acc;
    }, {} as Record<string, any[]>);
  }, [services]);

  // Filter services based on active tab and search query
  const filteredServices = useMemo(() => {
    const currentTabServices = groupedServices[activeTab] || [];

    if (!serviceSearchQuery.trim()) {
      return currentTabServices;
    }

    const query = serviceSearchQuery.toLowerCase();
    return currentTabServices.filter((service: any) =>
      service.name.toLowerCase().includes(query)
    );
  }, [groupedServices, activeTab, serviceSearchQuery]);

  useEffect(() => {
    const fetchServices = async () => {
      if (clinicId) {
        try {
          const servicesData = await getAllServices(clinicId.toString());
          if (
            servicesData &&
            servicesData.data &&
            Array.isArray(servicesData.data.data)
          ) {
            const processedServices = servicesData.data.data.map(
              (service: any) => ({
                ...service,
                displayImage:
                  !service.image || service.image.length === 0
                    ? RecordImagePurple
                    : getAvatarSrc(service.image),
              })
            );
            setServices(processedServices);
          } else {
            console.error(
              "Fetched data is not in the expected format:",
              servicesData
            );
          }
        } catch (error) {
          console.error("Error fetching services:", error);
        }
      }
    };

    fetchServices();
  }, [clinicId]);

  useEffect(() => {
    if (activeTab === "" && services.length > 0) {
      const firstServiceType = services[0].type;
      const categoryToActivate = serviceTypeMap[firstServiceType];
      if (categoryToActivate) {
        setActiveTab(categoryToActivate);
      }
    }
  }, [services]);

  useEffect(() => {
    if (paymentType === "scan") {
      setIsQRModalOpen(true);
    } else {
      setIsQRModalOpen(false);
    }
  }, [paymentType]);

  const toggleSelect = (item: any) => {
    setSelected((prev) => {
      const exists = prev.find((p) => p.id === item.id && p.name === item.name);
      if (exists) {
        return prev.filter((p) => !(p.id === item.id && p.name === item.name));
      }
      // Don't include qty property when adding to selected
      const { qty, ...itemWithoutQty } = item;
      return [...prev, { ...itemWithoutQty, qty: 1 }];
    });
  };

  const handleAdd = () => {
    setCart((prev) => {
      const updated = [...prev];
      selected.forEach((s) => {
        const exists = updated.find((p) => p.id === s.id);
        if (exists) {
          exists.qty += s.qty;
        } else {
          updated.push({ ...s });
        }
      });
      return updated;
    });
    setSelected([]);
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = watch("discount") || 0;
  const vat = vatEnabled ? subtotal * 0.13 : 0;
  const total = subtotal + vat - discount;

  const fetchTransaction = async (id: number) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/transaction/${id}`);
      if (!res.ok) {
        const text = await res.text();
        throw new Error(`Fetch failed: ${res.status} ${text}`);
      }
      const data = await res.json();
      setTransaction(data);
      setCart(data.items || []);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to fetch transaction");
    } finally {
      setLoading(false);
    }
  };

  const handleSelectTransaction = (id: number) => {
    setIsRecentModalOpen(false);
    router.push(`bill/transaction/${id}`);
  };

  const handlePatientSelect = (patient: Patient) => {
    setActivePatient(patient.id);
    setIsAddAppointmentModalOpen(false);
  };

  const handleRecentTransactionClick = async () => {
    setIsRecentModalOpen(true);
    if (clinicId) {
      try {
        console.log("Fetching transaction summary for clinic ID:", clinicId);
        const summaryResponse = await getTransactionSummary(
          clinicId.toString()
        );
        console.log("Transaction Summary Data:", summaryResponse);

        if (
          summaryResponse?.data?.success &&
          Array.isArray(summaryResponse.data.data)
        ) {
          const transformedData = summaryResponse.data.data.map(
            (summaryItem: any) => {
              const transactionDate = new Date(summaryItem.transactionDate);
              const date = transactionDate.toLocaleDateString();
              const time = transactionDate.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              });

              return {
                id: summaryItem.transactionId, // Using transactionId as id
                transactionId: summaryItem.transactionId,
                customerPhoto: CustomerPhoto, // Placeholder image
                customer: summaryItem.patientName,
                date: date,
                time: time,
                totalCharge: parseFloat(summaryItem.totalPrice),
                discountAmount: 0, // Irrelevant in UI
                collectionCharge: 0, // Irrelevant in UI
                items: summaryItem.serviceType
                  .split(", ")
                  .map((service: string) => ({
                    name: service,
                    qty: 1,
                    price: 0,
                    tag: serviceTypeMap[service.trim()] || service.trim(),
                  })),
              };
            }
          );
          setTransactionSummaryData(transformedData);
        }
      } catch (error) {
        console.error("Error fetching transaction summary:", error);
      }
    } else {
      console.log("Clinic ID not found, cannot fetch transaction summary.");
    }
  };

  const onSubmit = async (data: InvoiceForm) => {
    if (!clinicId) {
      toast.error("Clinic information is not available.");
      return;
    }
    if (!activePatient) {
      toast.error("Please select a patient.");
      return;
    }
    if (cart.length === 0) {
      toast.error("Cannot create a transaction with an empty cart.");
      return;
    }

    if (data.receivedAmount < total) {
      toast.error("Received amount cannot be less than the total amount.");
      return;
    }

    let discountPercentage = 0;
    if (isPercentage) {
      discountPercentage = data.discount;
    } else if (subtotal > 0) {
      discountPercentage = (data.discount / subtotal) * 100;
    }

    const transactionData = {
      patientId: activePatient,
      items: cart.map((item) => {
        const service = services.find((s) => s.id === item.id);
        return {
          serviceId: item.id,
          serviceType: service?.type || "PRODUCT", // Default to PRODUCT if not found
          quantity: item.qty,
        };
      }),
      receivedAmount: data.receivedAmount,
      paymentType: paymentType.charAt(0).toUpperCase() + paymentType.slice(1),
      clinicId: clinicId,
      note: data.note,
      vatPercent: vatEnabled ? 13 : 0,
      discountPercentage: discountPercentage,
      transactionDate: new Date().toISOString(),
    };

    console.log("Transaction Payload:", transactionData); // Log the payload

    setLoading(true);
    try {
      await createTransaction(transactionData);
      toast.success("Transaction created successfully!");
      resetForm();
    } catch (error: any) {
      console.error("Failed to create transaction:", error);
      toast.error(error.message || "Failed to create transaction.");
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setCart([]);
    setSelected([]);
    setActivePatient(null);
    // Reset react-hook-form fields
    // Note: This is a basic reset. For a more complex form, you might need `reset(defaultValues)`
    setValue("receivedAmount", 0);
    setValue("discount", 0);
    setValue("note", "");
  };

  return (
    <S.Wrapper>
      {/* Left */}
      <S.LeftPanel>
        <S.Tabs>
          {Object.keys(groupedServices).map((tab) => (
            <S.Tab
              key={tab}
              active={activeTab === tab}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </S.Tab>
          ))}
        </S.Tabs>

        <S.SearchWrapper>
          <S.SearchInputWrapper>
            <S.SearchIcon />
            <S.SearchInput
              placeholder="Search Service"
              value={serviceSearchQuery}
              onChange={(e) => setServiceSearchQuery(e.target.value)}
            />
          </S.SearchInputWrapper>
          <S.SearchButton
            type="button"
            onClick={() => {
              // Optional: You can add additional search logic here if needed
              console.log("Searching for:", serviceSearchQuery);
            }}
          >
            Search
          </S.SearchButton>
        </S.SearchWrapper>

        <S.FormGroup>
          <S.Label>Select Category</S.Label>
          <S.Row>
            <Controller
              name="category"
              control={control}
              render={({ field }) => (
                <S.Select
                  {...field}
                  value={tabToDropdown[activeTab] || "procedure"}
                  onChange={(e) => {
                    const newDropdownValue = e.target.value;
                    field.onChange(e);
                    const newTabValue = dropdownToTab[newDropdownValue];
                    if (newTabValue) {
                      setActiveTab(newTabValue);
                    }
                  }}
                >
                  <option value="procedure">Procedure</option>
                  <option value="product">Product</option>
                  <option value="lab">Lab Test</option>
                </S.Select>
              )}
            />
            <S.AddButton onClick={handleAdd}>Add</S.AddButton>
          </S.Row>
        </S.FormGroup>

        <S.CardGrid>
          {filteredServices.map((item: any) => (
            <S.Card
              key={`${item.id}-${item.name}`}
              selected={
                !!selected.find((s) => s.id === item.id && s.name === item.name)
              }
              onClick={() => toggleSelect(item)}
            >
              <div
                style={{
                  position: "relative",
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  overflow: "hidden",
                  marginBottom: "0.5rem",
                }}
              >
                <Image
                  src={item.displayImage}
                  alt={item.name}
                  layout="fill"
                  objectFit="cover"
                />
              </div>
              <S.CardItemName>{truncateText(item.name, 10)}</S.CardItemName>
              <S.CardItemPrice>Rs {item.price}</S.CardItemPrice>
            </S.Card>
          ))}
        </S.CardGrid>
      </S.LeftPanel>

      {/* Right */}
      <S.RightPanel>
        <S.Row>
          <S.Header>Invoice</S.Header>
          <S.SearchWrapper>
            <S.SearchInputWrapper>
              <S.SearchIcon />
              <S.SearchInput
                placeholder="Search Patient"
                onClick={handlePatientSearchClick}
                readOnly
              />
            </S.SearchInputWrapper>
            <S.SearchButton type="button" onClick={handlePatientSearchClick}>
              Search
            </S.SearchButton>
          </S.SearchWrapper>
          <S.OutlineButton onClick={handleRecentTransactionClick}>
            Recent Transaction
          </S.OutlineButton>
        </S.Row>

        <S.TableWrapper>
          <S.TableHeaderRow>
            <div>Item</div>
            <div>Qty</div>
            <div>Unit Price</div>
            <div>Amount</div>
            <div>Action</div>
          </S.TableHeaderRow>
          <S.TableBody>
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
                <S.TableRow key={c.id}>
                  <div>{c.name}</div>

                  <S.QtyControl>
                    <S.MinusButton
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
                    </S.MinusButton>
                    <span>{c.qty}</span>
                    <S.PlusButton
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
                    </S.PlusButton>
                  </S.QtyControl>

                  <div>Rs {c.price}</div>
                  <div>Rs {c.qty * c.price}</div>
                  <div>
                    <S.RemoveBtn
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
                    </S.RemoveBtn>
                  </div>
                </S.TableRow>
              ))
            )}
          </S.TableBody>
        </S.TableWrapper>

        <form onSubmit={handleSubmit(onSubmit)}>
          <S.TransactionContainer>
            <S.TransactionLeft>
              <S.TransactionRow>
                <S.TransactionLabel>Received Amount :</S.TransactionLabel>
                <Controller
                  name="receivedAmount"
                  control={control}
                  render={({ field }) => (
                    <S.TransactionInput
                      type="number"
                      placeholder="0"
                      {...field}
                    />
                  )}
                />
              </S.TransactionRow>

              <S.TransactionRow>
                <S.TransactionLabel>Change Amount :</S.TransactionLabel>
                <S.TransactionInput
                  type="number"
                  placeholder="0"
                  value={Math.max(0, watch("receivedAmount") - total)}
                  readOnly
                />
              </S.TransactionRow>

              <S.TransactionCol>
                <S.TransactionLabel>Payment Type :</S.TransactionLabel>
                <S.PaymentTypeContainer>
                  <S.PaymentButton
                    type="button"
                    active={paymentType === "cash"}
                    onClick={() => setPaymentType("cash")}
                  >
                    <FaMoneyBillWave /> Cash
                  </S.PaymentButton>

                  <S.PaymentButton
                    type="button"
                    active={paymentType === "card"}
                    onClick={() => setPaymentType("card")}
                  >
                    <FaCreditCard /> Card
                  </S.PaymentButton>

                  <S.PaymentButton
                    type="button"
                    active={paymentType === "scan"}
                    onClick={() => setPaymentType("scan")}
                  >
                    <FaQrcode /> Scan
                  </S.PaymentButton>
                </S.PaymentTypeContainer>
              </S.TransactionCol>

              <div>
                <S.TransactionLabel
                  style={{ marginBottom: "0.5rem", display: "block" }}
                >
                  Note :
                </S.TransactionLabel>
                <Controller
                  name="note"
                  control={control}
                  render={({ field }) => (
                    <S.NoteTextArea placeholder="Type Note..." {...field} />
                  )}
                />
              </div>
            </S.TransactionLeft>

            <S.TransactionRight>
              <S.SummaryRow>
                <S.SummaryLabel>Sub Total:</S.SummaryLabel>
                <S.SummaryValue>Rs.{subtotal.toLocaleString()}</S.SummaryValue>
              </S.SummaryRow>

              <S.VATRow>
                <div style={{ display: "flex", alignItems: "center" }}>
                  <S.VATCheckbox
                    type="checkbox"
                    checked={vatEnabled}
                    onChange={(e) => setVatEnabled(e.target.checked)}
                  />
                  <S.VATLabel>VAT 13%</S.VATLabel>
                </div>
                <S.VATValue>
                  {vatEnabled ? (subtotal * 0.13).toFixed(2) : "0.00"}
                </S.VATValue>
              </S.VATRow>

              <S.DiscountRow>
                <S.DiscountLabel>Discount</S.DiscountLabel>
                <S.DiscountInputWrapper>
                  <Controller
                    name="discount"
                    control={control}
                    render={({ field }) => (
                      <S.DiscountInput
                        type="number"
                        placeholder={isPercentage ? "0%" : "0.00"}
                        {...field}
                        max={isPercentage ? 100 : subtotal}
                        min={0}
                        onChange={(e) => {
                          const value = parseFloat(e.target.value) || 0;
                          if (isPercentage && value > 100) {
                            field.onChange(100);
                          } else if (!isPercentage && value > subtotal) {
                            field.onChange(subtotal);
                          } else if (value < 0) {
                            field.onChange(0);
                          } else {
                            field.onChange(value);
                          }
                        }}
                      />
                    )}
                  />
                  <S.DiscountToggleButton
                    type="button"
                    onClick={() => setIsPercentage((prev) => !prev)}
                  >
                    {isPercentage ? "%" : "Rs"}
                  </S.DiscountToggleButton>
                </S.DiscountInputWrapper>
              </S.DiscountRow>

              <S.TotalRow>
                <S.SummaryLabel>Total Amount</S.SummaryLabel>
                <S.SummaryValue>
                  Rs.{Math.max(0, total).toLocaleString()}
                </S.SummaryValue>
              </S.TotalRow>
            </S.TransactionRight>
          </S.TransactionContainer>
          <S.FooterButtons>
            <S.CancelButton type="button">Cancel</S.CancelButton>
            <S.SaveButton type="submit">Save</S.SaveButton>
          </S.FooterButtons>
        </form>
      </S.RightPanel>

      {isAddAppointmentModalOpen && (
        <BillPatientSearchModal
          onClose={() => setIsAddAppointmentModalOpen(false)}
          patients={billablePatients}
          onPatientSelect={handlePatientSelect}
        />
      )}
      {isQRModalOpen && <QRModal onClose={() => setIsQRModalOpen(false)} />}
      {isRecentModalOpen && (
        <RecentTransactionModal
          transactions={transactionSummaryData}
          onClose={() => setIsRecentModalOpen(false)}
          onSelectTransaction={handleSelectTransaction}
        />
      )}
    </S.Wrapper>
  );
};

export default Page;
