
import React from "react";
import {
  UseFormRegister,
  Control,
  Controller,
  FieldErrors,
  useFieldArray,
} from "react-hook-form";
import styled from "@emotion/styled";
import {
  FormGroup,
  FormRow,
  Label,
  DayCard,
  DayHeader,
  DayName,
  SlotsWrap,
  PeriodLabel,
  ChipRow,
  SlotChip,
  ToggleWrapper,
  ToggleCheckbox,
  Slider,
} from "../formStyles";

interface ManagementAvailabilityStepProps {
  control: Control<any>;
  register: UseFormRegister<any>;
  errors: FieldErrors<any>;
}

const initialSlots = {
  morning: [
    { label: "06:00–06:30", selected: false },
    { label: "06:30–07:30", selected: false },
    { label: "08:30–09:00", selected: false },
    { label: "09:00–09:30", selected: false },
    { label: "09:30–10:00", selected: false },
    { label: "10:00–11:30", selected: false },
    { label: "11:30–12:00", selected: false },
  ],
  afternoon: [
    { label: "12:00–12:30", selected: false },
    { label: "12:30–01:30", selected: false },
    { label: "01:30–02:00", selected: false },
    { label: "02:00–02:30", selected: false },
    { label: "02:30–03:00", selected: false },
    { label: "03:00–04:30", selected: false },
    { label: "04:30–05:00", selected: false },
  ],
  evening: [
    { label: "05:00–05:30", selected: false },
    { label: "05:30–06:30", selected: false },
    { label: "06:30–07:00", selected: false },
    { label: "07:00–07:30", selected: false },
    { label: "07:30–08:00", selected: false },
    { label: "08:00–09:30", selected: false },
    { label: "09:30–10:00", selected: false },
  ],
};

const daysOfWeek = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const FormRowInner = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  gap: 1em;
`;

const FormGroupInner = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

export const ManagementAvailabilityStep: React.FC<ManagementAvailabilityStepProps> = ({ control, register, errors }) => {
  const { fields, update } = useFieldArray({
    control,
    name: "availability",
  });

  return (
    <>
        <FormRowInner>
            <FormGroupInner>
                <Label>Team Member Status</Label>
                <Controller
                    name="status"
                    control={control}
                    defaultValue="active"
                    render={({ field }) => (
                        <ToggleWrapper>
                            <ToggleCheckbox 
                                type="checkbox" 
                                checked={field.value === 'active'}
                                onChange={(e) => field.onChange(e.target.checked ? 'active' : 'inactive')}
                            />
                            <Slider />
                        </ToggleWrapper>
                    )}
                />
            </FormGroupInner>
        </FormRowInner>
        <Label>Working Days</Label>
        {fields.map((item, dayIndex) => {
            const day = item as any; // Cast to any to access properties
            return (
                <DayCard key={item.id}>
                    <DayHeader>
                        <Controller
                            name={`availability.${dayIndex}.isActive`}
                            control={control}
                            render={({ field }) => (
                                <ToggleWrapper>
                                    <ToggleCheckbox 
                                        type="checkbox" 
                                        checked={field.value}
                                        onChange={(e) => field.onChange(e.target.checked)}
                                    />
                                    <Slider />
                                </ToggleWrapper>
                            )}
                        />
                        <DayName $enabled={day.isActive}>
                            {day.dayOfWeek}
                        </DayName>
                    </DayHeader>

                    {day.isActive && (
                        <SlotsWrap>
                            {Object.keys(day.slots).map((period) => (
                                <div key={period}>
                                    <PeriodLabel>{period.charAt(0).toUpperCase() + period.slice(1)} Slot</PeriodLabel>
                                    <ChipRow>
                                        {(day.slots as any)[period].map((slot: any, slotIndex: number) => (
                                            <Controller
                                                key={slotIndex}
                                                name={`availability.${dayIndex}.slots.${period}.${slotIndex}.selected`}
                                                control={control}
                                                render={({ field }) => (
                                                    <SlotChip
                                                        type="button"
                                                        $selected={field.value}
                                                        onClick={() => field.onChange(!field.value)}
                                                    >
                                                        {slot.label}
                                                    </SlotChip>
                                                )}
                                            />
                                        ))}
                                    </ChipRow>
                                </div>
                            ))}
                        </SlotsWrap>
                    )}
                </DayCard>
            );
        })}
    </>
  );
};

export default ManagementAvailabilityStep;
