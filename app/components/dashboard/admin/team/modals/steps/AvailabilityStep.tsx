"use client";

import React, { useEffect } from "react";
import {
  Control,
  Controller,
  FieldErrors,
  UseFormRegister,
  useFieldArray,
  useWatch,
} from "react-hook-form";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  FormGroup,
  FormRow,
  Label,
  FormField,
  DayCard,
  DayHeader,
  DayName,
  ToggleWrapper,
  ToggleCheckbox,
  Slider,
  SlotsWrap,
  PeriodLabel,
  ChipRow,
  SlotChip,
} from "../formStyles";
import { Availability, Period } from "@/app/form/medicalStaffValidators";

interface Props {
  register: UseFormRegister<any>;
  errors: FieldErrors<Availability>;
  control: Control<any>;
}

const initialSlots = {
  morning: [
    "06:00-06:30",
    "06:30-07:30",
    "08:30-09:00",
    "09:00-09:30",
    "09:30-10:00",
    "10:00-11:30",
    "11:30-12:00",
  ],
  afternoon: [
    "12:00-12:30",
    "12:30-01:30",
    "01:30-02:00",
    "02:00-02:30",
    "02:30-03:00",
    "03:00-04:30",
    "04:30-05:00",
  ],
  evening: [
    "05:00-05:30",
    "05:30-06:30",
    "06:30-07:00",
    "07:00-07:30",
    "07:30-08:00",
    "08:00-09:30",
    "09:30-10:00",
  ],
};

const periods: Period[] = ["morning", "afternoon", "evening"];
const daysOfWeek = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

export const AvailabilityStep: React.FC<Props> = ({
  register,
  errors,
  control,
}) => {
  const { fields, replace } = useFieldArray({
    control,
    name: "availability.availability",
    keyName: "id",
  });

  const watchedAvailability = useWatch({
    control,
    name: "availability.availability",
    defaultValue: [],
  });

  useEffect(() => {
    if (fields.length > 0) return;
    const initialAvailability = daysOfWeek.map((day) => ({
      day,
      enabled: false,
      slots: { morning: [], afternoon: [], evening: [] },
    }));
    replace(initialAvailability);
  }, [fields, replace]);

  // ✅ show validation errors in toast
  useEffect(() => {
    if (errors.consultationFee?.message)
      toast.error(errors.consultationFee.message);
    if (errors.followUpFee?.message) toast.error(errors.followUpFee.message);
    if (errors.availability?.message)
      toast.error(errors.availability.message as string);
  }, [errors]);

  return (
    <>
      <FormGroup>
        <Label>Doctor Status (Active/Inactive)</Label>
        <Controller
          name="availability.isActive"
          control={control}
          defaultValue={true}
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
      </FormGroup>

      <Label>Working Days & Slots</Label>
      {fields.map((day, dayIndex) => {
        const dayName = (day as any).day;
        const isEnabled = watchedAvailability[dayIndex]?.enabled;
        return (
          <DayCard key={day.id}>
            <DayHeader>
              <Controller
                name={`availability.availability.${dayIndex}.enabled`}
                control={control}
                defaultValue={false}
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
              <DayName $enabled={isEnabled}>{dayName}</DayName>
            </DayHeader>

            {isEnabled && (
              <SlotsWrap>
                {periods.map((period) => (
                  <Controller
                    key={period}
                    name={`availability.availability.${dayIndex}.slots.${period}`}
                    control={control}
                    defaultValue={[]}
                    render={({ field }) => (
                      <>
                        <PeriodLabel>
                          {period.charAt(0).toUpperCase() + period.slice(1)}{" "}
                          Slot
                        </PeriodLabel>
                        <ChipRow>
                          {initialSlots[period].map((slotLabel) => {
                            const isSelected = field.value.includes(slotLabel);
                            return (
                              <SlotChip
                                key={slotLabel}
                                type="button"
                                $selected={isSelected}
                                onClick={() => {
                                  const newValue = isSelected
                                    ? field.value.filter(
                                        (s: string) => s !== slotLabel
                                      )
                                    : [...field.value, slotLabel];
                                  field.onChange(newValue);
                                }}
                              >
                                {slotLabel}
                              </SlotChip>
                            );
                          })}
                        </ChipRow>
                      </>
                    )}
                  />
                ))}
              </SlotsWrap>
            )}
          </DayCard>
        );
      })}

      <FormRow>
        <FormGroup>
          <Label htmlFor="consultationFee">Consultation Fee</Label>
          <FormField
            id="consultationFee"
            {...register("availability.consultationFee")}
            placeholder="e.g., 500"
          />
        </FormGroup>

        <FormGroup>
          <Label htmlFor="followUpFee">Follow-up Fee</Label>
          <FormField
            id="followUpFee"
            {...register("availability.followUpFee")}
            placeholder="e.g., 300"
          />
        </FormGroup>
      </FormRow>

      {/* Toast Container for this step */}
      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
};
