"use client";

import { Drawer } from "vaul";
import { cn } from "./util";

export default function Footer({ className }: { className?: string }) {
  return (
    <Drawer.Root>
      <footer className={cn("text-brand", className)}>
        © 2025 Nectar Studio. All rights reserved /{" "}
        <Drawer.Trigger className="">Legal</Drawer.Trigger>
      </footer>
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 bg-black/40 z-10" />
        <Drawer.Content className="bg-neutral-950 p-8 pt-5 md:p-10 md:pt-10 fixed bottom-0 left-0 right-0 text-xs text-neutral-500 rounded-t-xl z-20">
          <div className="justify-between max-w-5xl flex gap-8 md:gap-12 m-auto flex-col md:flex-row">
            <div className="md:hidden mx-auto w-16 h-1.5 flex-shrink-0 rounded-full bg-neutral-600" />
            <div className="text-xs">
              <div className="text-neutral-200 mb-4">Legal information</div>
              <div className="leading-5">
                Nectar Studio d.o.o.
                <br />
                Design and development
                <br />
                India
              </div>
            </div>
            <div className="text-xs flex flex-col justify-between flex-1 leading-5">
              <div className="[&]:[text-wrap:balance] mb-4">
                The agency is registered at the MSME in India
                under Registration number 081528558 / Identification number
                081528558 / OIB 57408517057
              </div>
              <div className="[&]:[text-wrap:balance]">
                Share capital of the agency of 1,50,000.00 INR has been paid in
                full.  Board Member: Harshit, Satya 
              </div>
            </div>
            <div className="text-xs">
              <div className="text-neutral-200 mb-4">Contact</div>
              <div className="leading-5">
                <a
                  href="mailto:nectarsof@gmail.com"
                  className="hover:text-neutral-200 transition-colors duration-200"
                >
                  nectarsof@gmail.com
                </a>
                <br />
                <a
                  href="https://wa.me/917004584141"
                  className="hover:text-neutral-200 transition-colors duration-200"
                >
                  Nikhil/wa.me
                </a>
                <br />
                <a
                  href="https://wa.me/916026572355"
                  className="hover:text-neutral-200 transition-colors duration-200"
                >
                  Parasar/wa.me
                </a>
              </div>
            </div>
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
