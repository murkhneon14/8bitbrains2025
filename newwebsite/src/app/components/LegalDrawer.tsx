"use client";

import { Drawer } from "vaul";

import { ReactNode } from "react";

export default function LegalDrawer({ children }: { children?: ReactNode }) {
  return (
    <Drawer.Root>
      <Drawer.Trigger className="hover:text-brand focus-brand">
        {children}
      </Drawer.Trigger>

      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 bg-black/40 z-10 backdrop-blur-sm" />
        <Drawer.Content className="bg-background p-8 pt-5 md:p-10 md:pt-10 fixed bottom-0 left-0 right-0 text-xs text-muted-foreground2 z-20 rounded-t-none focus-visible:outline-none">
          <div className="justify-between max-w-5xl flex gap-8 md:gap-12 m-auto flex-col md:flex-row">
            <div className="md:hidden mx-auto w-16 h-1.5 flex-shrink-0 rounded-full" />
            <div className="text-xs">
              <div className="text-foreground mb-4">Legal information</div>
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
                full. Board Member: Harshit & Satya
              </div>
            </div>
            <div className="text-xs">
              <div className="text-foreground mb-4">Contact</div>
              <div className="leading-5">
                <a
                  href="mailto:hello@buka.studio"
                  className="hover:text-brand focus-brand"
                >
                  nectarsof@gmail.com
                </a>
                <br />
                <a
                  href="https://wa.me/917004584141"
                  className="hover:text-brand focus-brand"
                >
                  Nikhil
                </a>
                <br />
                <a
                  href="https://wa.me/916026572355"
                  className="hover:text-brand focus-brand"
                >
                  Parasar
                </a>
              </div>
            </div>
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
