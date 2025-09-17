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
import { Availability, Period, Slot } from "@/app/form/medicalStaffValidators";

interface Props {
  register: UseFormRegister<any>;
  errors: FieldErrors<Availability>;
  control: Control<any>;
}

// Fixed time slots with proper 24-hour format
const initialSlots = {
  morning: [
    { startTime: "06:00", endTime: "06:30", maxPatients: 5 },
    { startTime: "06:30", endTime: "07:30", maxPatients: 5 },
    { startTime: "07:30", endTime: "08:30", maxPatients: 5 },
    { startTime: "08:30", endTime: "09:00", maxPatients: 5 },
    { startTime: "09:00", endTime: "09:30", maxPatients: 5 },
    { startTime: "09:30", endTime: "10:00", maxPatients: 5 },
    { startTime: "10:00", endTime: "11:00", maxPatients: 5 },
    { startTime: "11:00", endTime: "12:00", maxPatients: 5 },
  ],
  afternoon: [
    { startTime: "12:00", endTime: "12:30", maxPatients: 5 },
    { startTime: "12:30", endTime: "13:30", maxPatients: 5 },
    { startTime: "13:30", endTime: "14:00", maxPatients: 5 },
    { startTime: "14:00", endTime: "14:30", maxPatients: 5 },
    { startTime: "14:30", endTime: "15:00", maxPatients: 5 },
    { startTime: "15:00", endTime: "16:00", maxPatients: 5 },
    { startTime: "16:00", endTime: "17:00", maxPatients: 5 },
  ],
  evening: [
    { startTime: "17:00", endTime: "17:30", maxPatients: 5 },
    { startTime: "17:30", endTime: "18:30", maxPatients: 5 },
    { startTime: "18:30", endTime: "19:00", maxPatients: 5 },
    { startTime: "19:00", endTime: "19:30", maxPatients: 5 },
    { startTime: "19:30", endTime: "20:00", maxPatients: 5 },
    { startTime: "20:00", endTime: "21:00", maxPatients: 5 },
    { startTime: "21:00", endTime: "22:00", maxPatients: 5 },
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

  // Initialize availability structure
  useEffect(() => {
    if (fields.length === 0) {
      const initialAvailability = daysOfWeek.map((day) => ({
        day,
        enabled: false,
        slots: {
          morning: [],
          afternoon: [],
          evening: [],
        },
      }));
      replace(initialAvailability);
    }
  }, [fields.length, replace]);

  // Show validation errors in toast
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
          // REMOVE defaultValue={true} - let form handle defaults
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
                // REMOVE defaultValue={false} - let form handle defaults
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
                    // REMOVE defaultValue={[]} - let form handle defaults
                    render={({ field }) => (
                      <>
                        <PeriodLabel>
                          {period.charAt(0).toUpperCase() + period.slice(1)}{" "}
                          Slots
                        </PeriodLabel>
                        <ChipRow>
                          {initialSlots[period].map((slot) => {
                            const slotLabel = `${slot.startTime}-${slot.endTime}`;
                            const isSelected =
                              field.value?.some(
                                (s: Slot) =>
                                  s.startTime === slot.startTime &&
                                  s.endTime === slot.endTime
                              ) || false;

                            return (
                              <SlotChip
                                key={slotLabel}
                                type="button"
                                $selected={isSelected}
                                onClick={() => {
                                  const newSlot = {
                                    startTime: slot.startTime,
                                    endTime: slot.endTime,
                                    maxPatients: slot.maxPatients || 5,
                                  };

                                  const currentSlots = field.value || [];
                                  const newValue = isSelected
                                    ? currentSlots.filter(
                                        (s: Slot) =>
                                          !(
                                            s.startTime === newSlot.startTime &&
                                            s.endTime === newSlot.endTime
                                          )
                                      )
                                    : [...currentSlots, newSlot];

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
            type="number"
            {...register("availability.consultationFee")}
            placeholder="e.g., 500"
          />
        </FormGroup>

        <FormGroup>
          <Label htmlFor="followUpFee">Follow-up Fee</Label>
          <FormField
            id="followUpFee"
            type="number"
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
