"use client";

import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { SheetContent } from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import Image from "next/image";

type FormData = z.infer<typeof schema>;

const schema = z.object({
  client: z.string().min(1, "Client name is required"),
  email: z.string().email("Invalid email"),
  items: z
    .array(
      z.object({
        name: z.string().min(1, "Item name required"),
        qty: z.number().min(1),
        price: z.number().min(0),
      }),
    )
    .min(1, "At least one item required"),
});

const SideForm = ({ id }: { id?: string }) => {
  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      client: "",
      email: "",
      items: [
        { name: "", qty: 0, price: 0 },
        { name: "", qty: 0, price: 0 },
      ],
    },
  });

  const { register, control, handleSubmit, formState } = form;

  const { fields, append, remove } = useFieldArray({
    control,
    name: "items",
  });

  const onSubmit = (data: FormData) => {
    console.log("FORM DATA:", data);
  };

  return (
    <SheetContent
      side="left"
      showCloseButton={false}
      className="w-full p-[50px_56px_32px_150px] rounded-r-[20px] overflow-y-auto"
    >
      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Header */}
        <h2 className="text-2xl leading-8 tracking-[-0.5px] font-bold mb-11.5">
          {id ? (
            <>
              Edit <span className="text-indigo-600">#{id}</span>
            </>
          ) : (
            "New Invoice"
          )}
        </h2>

        {/* Client Info */}
        <div className="space-y-6.25 mb-[50px]">
          <p className="text-[#7C5DFA] font-bold text-sm tracking-[-0.25px]">
            Bill From
          </p>
          <div className="">
            <Label className="mb-2.25">Street Address</Label>
            <Input {...register("client")} className="" />
            <p className="text-red-500 text-xs">
              {formState.errors.client?.message}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-6">
            <div className="col-span-1">
              <Label className="mb-2.25">City</Label>
              <Input {...register("client")} className="" />
              <p className="text-red-500 text-xs">
                {formState.errors.client?.message}
              </p>
            </div>
            <div className="col-span-1">
              <Label className="mb-2.25">Post Code</Label>
              <Input {...register("client")} className="" />
              <p className="text-red-500 text-xs">
                {formState.errors.client?.message}
              </p>
            </div>
            <div className="col-span-1">
              <Label className="mb-2.25">Country</Label>
              <Input {...register("client")} className="" />
              <p className="text-red-500 text-xs">
                {formState.errors.client?.message}
              </p>
            </div>
          </div>
        </div>

        {/* Client Info  */}

        <div className="space-y-6.25 mb-[50px]">
          <p className="text-[#7C5DFA] font-bold text-sm tracking-[-0.25px]">
            Bill To
          </p>
          <div className="">
            <Label className="mb-2.25">Client&apos;s Name</Label>
            <Input {...register("client")} className="" />
            <p className="text-red-500 text-xs">
              {formState.errors.client?.message}
            </p>
          </div>

          <div className="">
            <Label className="mb-2.25">Client&apos;s Email</Label>
            <Input {...register("client")} className="" />
            <p className="text-red-500 text-xs">
              {formState.errors.client?.message}
            </p>
          </div>
          <div className="">
            <Label className="mb-2.25">Street Address</Label>
            <Input {...register("client")} className="" />
            <p className="text-red-500 text-xs">
              {formState.errors.client?.message}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-6">
            <div className="col-span-1">
              <Label className="mb-2.25">City</Label>
              <Input {...register("client")} className="" />
              <p className="text-red-500 text-xs">
                {formState.errors.client?.message}
              </p>
            </div>
            <div className="col-span-1">
              <Label className="mb-2.25">Post Code</Label>
              <Input {...register("client")} className="" />
              <p className="text-red-500 text-xs">
                {formState.errors.client?.message}
              </p>
            </div>
            <div className="col-span-1">
              <Label className="mb-2.25">Country</Label>
              <Input {...register("client")} className="" />
              <p className="text-red-500 text-xs">
                {formState.errors.client?.message}
              </p>
            </div>
          </div>
        </div>

        {/* Invoice Info */}
        <div className="space-y-6.25 mb-9">
          <div className="grid grid-cols-2 gap-6">
            <div className="col-span-1">
              <Label className="mb-2.25">Invoice Date</Label>
              <Input {...register("client")} className="" />
              <p className="text-red-500 text-xs">
                {formState.errors.client?.message}
              </p>
            </div>
            <div className="col-span-1">
              <Label className="mb-2.25">Payment Terms</Label>
              <Input {...register("client")} className="" />
              <p className="text-red-500 text-xs">
                {formState.errors.client?.message}
              </p>
            </div>
          </div>
          <div className="">
            <Label className="mb-2.25">Project Description</Label>
            <Input {...register("client")} className="" />
            <p className="text-red-500 text-xs">
              {formState.errors.client?.message}
            </p>
          </div>
        </div>

        {/* Item List */}
        <div className="space-y-4">
          <p className="text-lg font-bold text-[#777F98] leading-8 tracking-[-0.38px]">
            Item List
          </p>

          {/* Header */}
          <div className="grid grid-cols-12 gap-4 text-xs text-[#7E88C3]">
            <span className="col-span-5">Item Name</span>
            <span className="col-span-2">Qty</span>
            <span className="col-span-2">Price</span>
            <span className="col-span-2">Total</span>
            <span className="col-span-1"></span>
          </div>

          {/* Dynamic Items */}
          {fields.map((field, index) => (
            <div
              key={field.id}
              className="grid grid-cols-12 gap-4 items-center"
            >
              <Input
                className="col-span-5"
                {...register(`items.${index}.name`)}
              />

              <Input
                type="number"
                className="col-span-2"
                {...register(`items.${index}.qty`, {
                  valueAsNumber: true,
                })}
              />

              <Input
                type="number"
                className="col-span-2"
                {...register(`items.${index}.price`, {
                  valueAsNumber: true,
                })}
              />

              <p className="col-span-2 text-sm font-semibold">
                {(
                  (form.watch(`items.${index}.qty`) || 0) *
                  (form.watch(`items.${index}.price`) || 0)
                ).toFixed(2)}
              </p>

              <Button
                type="button"
                variant="ghost"
                className="col-span-1 p-0"
                onClick={() => remove(index)}
              >
                <Image
                  src="/deleteIcon.svg"
                  alt="delete-icon"
                  width={12.44}
                  height={16}
                  className=" cursor-pointer"
                />
              </Button>
            </div>
          ))}

          {/* Error */}
          <p className="text-red-500 text-xs">
            {formState.errors.items?.message as string}
          </p>

          {/* Add Item */}
          <Button
            type="button"
            variant="secondary"
            className="w-full rounded-full text-[#7E88C3] bg-[#F9FAFE] py-4 min-h-12 mt-4"
            onClick={() => append({ name: "", qty: 0, price: 0 })}
          >
            + Add New Item
          </Button>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-2 pt-10">
          <Button
            type="button"
            variant="ghost"
            className="rounded-[24px] min-h-12 py-4 px-6.5 bg-[#F9FAFE] text-[#7E88C3] font-bold text-[15px] leading-3.75"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            className="bg-[#7C5DFA] hover:bg-[#9277FF] rounded-[24px] min-h-12 py-4 px-6.5 text-white font-bold text-[15px] leading-3.75"
          >
            Save Changes
          </Button>
        </div>
      </form>
    </SheetContent>
  );
};

export default SideForm;
