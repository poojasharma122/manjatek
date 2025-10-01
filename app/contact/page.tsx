import React from 'react';
import { Metadata } from "next";
import Contact from "./pageClient";

export const metadata: Metadata = {
  title: 'Kapcsolat | Menjatek',
}

export default async function Page() {
  return (
    <Contact></Contact>
  )
}