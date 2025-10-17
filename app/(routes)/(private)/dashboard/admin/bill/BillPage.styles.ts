import styled from "@emotion/styled";
import { FiSearch } from "react-icons/fi";

export const Wrapper = styled.div`
  display: flex;
  width: 90%;
  margin: 1em 0;
  gap: 1em;
`;

export const LeftPanel = styled.div`
  width: 45%;
  display: flex;
  flex-direction: column;
  gap: 1em;
`;

export const RightPanel = styled.div`
  width: 55%;
  display: flex;
  flex-direction: column;
  gap: 1em;
`;

export const Tabs = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: center;
`;

export const Tab = styled.button<{ active?: boolean }>`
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

export const SearchWrapper = styled.div`
  display: flex;
  width: 100%;
`;

export const SearchInputWrapper = styled.div`
  position: relative;
  flex: 1;
`;

export const SearchInput = styled.input`
  width: 100%;
  padding: 0.6rem 1rem 0.6rem 2.5rem;
  border: 1px solid #ccc;
  border-right: none;
  border-radius: 12px 0 0 12px;
  outline: none;
`;

export const SearchIcon = styled(FiSearch)`
  position: absolute;
  left: 0.8rem;
  top: 50%;
  transform: translateY(-50%);
  font-size: 1.1rem;
  color: #aaa;
`;

export const SearchButton = styled.button`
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

export const CardGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1rem;
  height: 650px;
  overflow-y: auto;
  padding-right: 0.5rem;

  -ms-overflow-style: none; /* IE and Edge */
  scrollbar-width: none; /* Firefox */
  &::-webkit-scrollbar {
    display: none; /* Chrome, Safari, Opera*/
  }
`;

export const ImageContainer = styled.div`
  display: flex;
  justify-content: center;
  grid-template-columns: repeat(4, 1fr);
  gap: 1rem;
  height: 500px;
  overflow-y: auto;
  padding-right: 0.5rem;
  border-radius: 16px;
  border: 1px solid var(--stroke);
`;

export const Card = styled.div<{ selected?: boolean }>`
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

export const AddButton = styled.button`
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

export const FormGroup = styled.div`
  margin-bottom: 1rem;
`;

export const Row = styled.div`
  display: flex;
  gap: 1em;
  align-items: center;
`;

export const Header = styled.div`
  color: #000;
  text-align: center;
  font-family: Urbanist;
  font-size: 24px;
  font-style: normal;
  font-weight: 600;
  line-height: 140%;
`;

export const Label = styled.label`
  display: block;
  font-size: 0.85rem;
  margin-bottom: 0.3rem;
`;

export const Select = styled.select`
  flex: 1;
  padding: 0.6rem;
  border-radius: 8px;
  border: 1px solid #ccc;
`;

export const PatientRecord = styled.div``;

export const RemoveBtn = styled.button`
  color: white;
  border: none;
  border-radius: 6px;
  padding: 0.3rem 0.6rem;
  font-size: 0.8rem;
  cursor: pointer;
`;

export const TableWrapper = styled.div`
  width: 100%;
  margin-bottom: 1rem;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
`;

export const TableBody = styled.div`
  height: 300px;
  max-height: 300px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;

  &::-webkit-scrollbar {
    width: 6px;
  }
  &::-webkit-scrollbar-thumb {
    background-color: rgba(0, 0, 0, 0.2);
    border-radius: 3px;
  }
`;

export const TableHeaderRow = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr 1fr;
  background: var(--color-secondary);
  font-weight: bold;
  padding: 0.6rem;
  border-bottom: 1px solid #ccc;
`;

export const TableRow = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr 1fr;
  padding: 0.6rem;
  border-bottom: 1px solid #eee;
  height: 80px;
  min-height: 80px;
  align-items: center;
`;

export const QtyControl = styled.div`
  display: flex;
  align-items: center;
  gap: 0.3rem;
  width: 60px;
  height: auto;
  border: 1px solid var(--stroke);
  border-radius: 4px;
  padding: 0.2rem;
`;

export const MinusButton = styled.button`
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

export const PlusButton = styled.button`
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

export const OutlineButton = styled.div`
  border: 1px solid var(--color-primary);
  color: var(--color-primary);
  border-radius: 8px;
  width: 250px;
  height: 40px;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
`;

export const CardItemName = styled.div`
  font-weight: 400;
`;

export const CardItemPrice = styled.div`
  color: var(--color-primary);
`;

export const PatientRecordCarousel = styled.div`
  display: flex;
  gap: 1rem;
  overflow-x: auto;
  padding: 0.5rem 0;

  &::-webkit-scrollbar {
    height: 6px;
  }
  &::-webkit-scrollbar-thumb {
    background-color: rgba(0, 0, 0, 0.2);
    border-radius: 3px;
  }
`;

export const RecordBox = styled.div<{ selected?: boolean }>`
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

export const TransactionContainer = styled.div`
  display: flex;
  gap: 2rem;
  margin-top: 1rem;
`;

export const TransactionLeft = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const TransactionRight = styled.div`
  width: 300px;
  background: #f8f7fc;
  padding: 1.5rem;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const TransactionRow = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

export const TransactionCol = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const TransactionLabel = styled.label`
  min-width: 120px;
  font-size: 0.9rem;
  color: var(--text-primary);
`;

export const TransactionInput = styled.input`
  flex: 1;
  padding: 8px 10px;
  border: 1px solid var(--stroke);
  border-radius: 12px;
  font-size: 0.9rem;
`;

export const PaymentTypeContainer = styled.div`
  display: flex;
  gap: 0.5rem;
  flex: 1;
`;

export const PaymentButton = styled.button<{ active?: boolean }>`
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

export const NoteTextArea = styled.textarea`
  width: 100%;
  padding: 0.8rem;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  font-size: 0.9rem;
  resize: vertical;
  min-height: 80px;
`;

export const SummaryRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.9rem;
`;

export const SummaryLabel = styled.span`
  color: var(--text-primary);
`;

export const SummaryValue = styled.span`
  font-weight: 500;
  color: var(--text-primary);
`;

export const VATRow = styled(SummaryRow)`
  align-items: center;
  border-radius: 8px;
  margin: 0.5rem 0;
`;

export const VATCheckbox = styled.input`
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

export const VATLabel = styled(SummaryLabel)`
  color: var(--text-primary);
`;

export const VATValue = styled(SummaryValue)`
  color: var(--text-primary);
`;

export const TotalRow = styled(SummaryRow)`
  font-size: 1.1rem;
  font-weight: 600;
  padding-top: 1rem;
  border-top: 1px solid #e0e0e0;
  margin-top: 1rem;
`;

export const DiscountRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-radius: 8px;
  margin: 0.5rem 0;
`;

export const DiscountLabel = styled(SummaryLabel)`
  color: var(--text-primary);
`;

export const DiscountInputWrapper = styled.div`
  position: relative;
  width: 50%;
`;

export const DiscountInput = styled.input`
  width: 100%;
  padding: 0.4rem 50px 0.4rem 0.6rem;
  border: 1px solid var(--stroke);
  border-radius: 6px;
  text-align: right;
  font-size: 0.85rem;
  background: white;
  color: var(--color-primary);
  box-sizing: border-box;
  padding-right: 60px;

  /* Remove the spinner arrows from number input */
  &::-webkit-inner-spin-button,
  &::-webkit-outer-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }

  /* For Firefox */
  -moz-appearance: textfield;
`;

export const DiscountToggleButton = styled.button`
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

export const FooterButtons = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  margin-top: 2rem;
  padding-top: 1rem;
`;

export const CancelButton = styled.button`
  flex: 1;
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

export const SaveButton = styled.button`
  flex: 1;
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
