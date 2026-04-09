"use client";

import { Command } from "lucide-react"
import { Button } from "@prisma/eclipse";

export default function ButtonPage() {
  return (
    <main className="p-12 flex flex-row items-center justify-center gap-12">
      <div className="p-6 flex flex-col items-center justify-start gap-6 border border-dashed border-[#9747FF]">
        <Button size="icon-lg" variant="ppg"><Command /></Button>
        <Button size="icon-lg" variant="ppg" disabled><Command /></Button>
        <Button size="icon-xl" variant="ppg"><Command /></Button>
        <Button size="icon-xl" variant="ppg" disabled><Command /></Button>
        <Button size="icon-2xl" variant="ppg"><Command /></Button>
        <Button size="icon-2xl" variant="ppg" disabled><Command /></Button>
        <Button size="icon-3xl" variant="ppg"><Command /></Button>
        <Button size="icon-3xl" variant="ppg" disabled><Command /></Button>

        <Button size="icon-lg" variant="orm"><Command /></Button>
        <Button size="icon-lg" variant="orm" disabled><Command /></Button>
        <Button size="icon-xl" variant="orm"><Command /></Button>
        <Button size="icon-xl" variant="orm" disabled><Command /></Button>
        <Button size="icon-2xl" variant="orm"><Command /></Button>
        <Button size="icon-2xl" variant="orm" disabled><Command /></Button>
        <Button size="icon-3xl" variant="orm"><Command /></Button>
        <Button size="icon-3xl" variant="orm" disabled><Command /></Button>

        <Button size="icon-lg" variant="default-strong"><Command /></Button>
        <Button size="icon-lg" variant="default-strong" disabled><Command /></Button>
        <Button size="icon-xl" variant="default-strong"><Command /></Button>
        <Button size="icon-xl" variant="default-strong" disabled><Command /></Button>
        <Button size="icon-2xl" variant="default-strong"><Command /></Button>
        <Button size="icon-2xl" variant="default-strong" disabled><Command /></Button>
        <Button size="icon-3xl" variant="default-strong"><Command /></Button>
        <Button size="icon-3xl" variant="default-strong" disabled><Command /></Button>

        <Button size="icon-lg" variant="default"><Command /></Button>
        <Button size="icon-lg" variant="default" disabled><Command /></Button>
        <Button size="icon-xl" variant="default"><Command /></Button>
        <Button size="icon-xl" variant="default" disabled><Command /></Button>
        <Button size="icon-2xl" variant="default"><Command /></Button>
        <Button size="icon-2xl" variant="default" disabled><Command /></Button>
        <Button size="icon-3xl" variant="default"><Command /></Button>
        <Button size="icon-3xl" variant="default" disabled><Command /></Button>

        <Button size="icon-lg" variant="default-weak"><Command /></Button>
        <Button size="icon-lg" variant="default-weak" disabled><Command /></Button>
        <Button size="icon-xl" variant="default-weak"><Command /></Button>
        <Button size="icon-xl" variant="default-weak" disabled><Command /></Button>
        <Button size="icon-2xl" variant="default-weak"><Command /></Button>
        <Button size="icon-2xl" variant="default-weak" disabled><Command /></Button>
        <Button size="icon-3xl" variant="default-weak"><Command /></Button>
        <Button size="icon-3xl" variant="default-weak" disabled><Command /></Button>

        <Button size="icon-lg" variant="error"><Command /></Button>
        <Button size="icon-lg" variant="error" disabled><Command /></Button>
        <Button size="icon-xl" variant="error"><Command /></Button>
        <Button size="icon-xl" variant="error" disabled><Command /></Button>
        <Button size="icon-2xl" variant="error"><Command /></Button>
        <Button size="icon-2xl" variant="error" disabled><Command /></Button>
        <Button size="icon-3xl" variant="error"><Command /></Button>
        <Button size="icon-3xl" variant="error" disabled><Command /></Button>
      </div>
      <div className="p-6 flex flex-col items-center justify-start gap-6 border border-dashed border-[#9747FF]">
        <Button size="lg" variant="ppg">Down the rabbit hole</Button>
        <Button size="lg" variant="ppg" disabled>Down the rabbit hole</Button>
        <Button size="xl" variant="ppg">Down the rabbit hole</Button>
        <Button size="xl" variant="ppg" disabled>Down the rabbit hole</Button>
        <Button size="2xl" variant="ppg">Down the rabbit hole</Button>
        <Button size="2xl" variant="ppg" disabled>Down the rabbit hole</Button>
        <Button size="3xl" variant="ppg">Down the rabbit hole</Button>
        <Button size="3xl" variant="ppg" disabled>Down the rabbit hole</Button>

        <Button size="lg" variant="orm">Down the rabbit hole</Button>
        <Button size="lg" variant="orm" disabled>Down the rabbit hole</Button>
        <Button size="xl" variant="orm">Down the rabbit hole</Button>
        <Button size="xl" variant="orm" disabled>Down the rabbit hole</Button>
        <Button size="2xl" variant="orm">Down the rabbit hole</Button>
        <Button size="2xl" variant="orm" disabled>Down the rabbit hole</Button>
        <Button size="3xl" variant="orm">Down the rabbit hole</Button>
        <Button size="3xl" variant="orm" disabled>Down the rabbit hole</Button>

        <Button size="lg" variant="default-strong">Down the rabbit hole</Button>
        <Button size="lg" variant="default-strong" disabled>Down the rabbit hole</Button>
        <Button size="xl" variant="default-strong">Down the rabbit hole</Button>
        <Button size="xl" variant="default-strong" disabled>Down the rabbit hole</Button>
        <Button size="2xl" variant="default-strong">Down the rabbit hole</Button>
        <Button size="2xl" variant="default-strong" disabled>Down the rabbit hole</Button>
        <Button size="3xl" variant="default-strong">Down the rabbit hole</Button>
        <Button size="3xl" variant="default-strong" disabled>Down the rabbit hole</Button>

        <Button size="lg" variant="default">Down the rabbit hole</Button>
        <Button size="lg" variant="default" disabled>Down the rabbit hole</Button>
        <Button size="xl" variant="default">Down the rabbit hole</Button>
        <Button size="xl" variant="default" disabled>Down the rabbit hole</Button>
        <Button size="2xl" variant="default">Down the rabbit hole</Button>
        <Button size="2xl" variant="default" disabled>Down the rabbit hole</Button>
        <Button size="3xl" variant="default">Down the rabbit hole</Button>
        <Button size="3xl" variant="default" disabled>Down the rabbit hole</Button>

        <Button size="lg" variant="default-weak">Down the rabbit hole</Button>
        <Button size="lg" variant="default-weak" disabled>Down the rabbit hole</Button>
        <Button size="xl" variant="default-weak">Down the rabbit hole</Button>
        <Button size="xl" variant="default-weak" disabled>Down the rabbit hole</Button>
        <Button size="2xl" variant="default-weak">Down the rabbit hole</Button>
        <Button size="2xl" variant="default-weak" disabled>Down the rabbit hole</Button>
        <Button size="3xl" variant="default-weak">Down the rabbit hole</Button>
        <Button size="3xl" variant="default-weak" disabled>Down the rabbit hole</Button>

        <Button size="lg" variant="error">Down the rabbit hole</Button>
        <Button size="lg" variant="error" disabled>Down the rabbit hole</Button>
        <Button size="xl" variant="error">Down the rabbit hole</Button>
        <Button size="xl" variant="error" disabled>Down the rabbit hole</Button>
        <Button size="2xl" variant="error">Down the rabbit hole</Button>
        <Button size="2xl" variant="error" disabled>Down the rabbit hole</Button>
        <Button size="3xl" variant="error">Down the rabbit hole</Button>
        <Button size="3xl" variant="error" disabled>Down the rabbit hole</Button>
      </div>
    </main>
  );
}
