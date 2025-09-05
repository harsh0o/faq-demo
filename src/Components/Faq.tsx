"use client";
import React, { useState } from "react";
import Accordian from "./Accordian";

const Faq = () => {

  const [accItems, setItems] = useState([
    {
      faq1id: "esim-what",
      title: "What is an eSIM?",
      description:
        "An eSIM (embedded SIM) is a digital SIM card built directly into your device. It allows you to activate cellular plans digitally without needing a physical SIM card.",
    },
    {
      faq2id: "esim-devices",
      title: "Which devices support eSIM?",
      description:
        "Many modern smartphones support eSIM, including recent iPhone models (iPhone XS and newer), Google Pixel phones, Samsung Galaxy devices, and select iPads.",
    },
    {
      faq3id: "esim-dual",
      title: "Can I use both eSIM and physical SIM simultaneously?",
      description:
        "Yes, most eSIM-compatible devices support Dual SIM functionality, allowing you to use both an eSIM and a physical SIM card at the same time.",
    },
    {
      faq4id: "esim-activation",
      title: "How do I activate an eSIM?",
      description:
        "To activate an eSIM, you typically scan a QR code provided by your carrier or enter the activation details manually in your device settings.",
    },
    {
      faq5id: "esim-benefits",
      title: "What are the advantages of using an eSIM?",
      description:
        "eSIMs offer several benefits: easy switching between carriers, no physical SIM card needed, ability to store multiple profiles, and environmentally friendly.",
    },
  ]);

  const [indexset, setIndexSet] = useState<null | number>(null)

  return (
    <>
      <h2>ESim FAQ</h2>
      {accItems?.map((items, i) => (
        <Accordian
          key={`faq${i}id`}
          title={items?.title}
          description={items?.description}
          isOpen={indexset}
          setIndexSet={setIndexSet}
          index={i}
        />
      ))}
    </>
  );
};

export default Faq;
