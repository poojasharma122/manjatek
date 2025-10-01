"use client";
import Image from "next/image";
import React, { useContext, useState } from "react";
import { FaBell, FaMicrophone, FaSearch, FaStop, FaUser } from "react-icons/fa";
import { IoArrowForwardOutline } from "react-icons/io5";
import { IoMdNotificationsOutline } from "react-icons/io";
import { IoSearch } from "react-icons/io5";
import UserStatesContext from "@/app/context/userStates";
// export default function ChessboardSidebarRight({isRecording, transcript, response}) {
export default function ChessboardSidebarRight() {
  const {isRecording, setIsRecording} = useContext(UserStatesContext);
  const toggleRecording = () => {
    setIsRecording((prevState) => !prevState);
  };
  return (
    <div>
      <div className="flex flex-row justify-between w-auto mr-5 pt-5 pb-5">
        <div className="bg-white p-3 rounded-full cursor-pointer flex items-center justify-center">
          <IoSearch className="text-xl" />
        </div>
        <div className="bg-white p-3 rounded-full cursor-pointer flex items-center justify-center">
          <IoMdNotificationsOutline className="text-xl" />
        </div>
        <div className="bg-white p-3 rounded-full flex flex-row items-center">
          <Image
            src="/user.jpg"
            alt="Felhasználó"
            width={32}
            height={40}
            className="rounded-full mr-2"
          />
          <h1 className="ml-2">Sali Meholli</h1>
        </div>
      </div>
      <div className="right-sidebar bg-white h-[85vh] w-[20rem] flex flex-col  mr-5 rounded-3xl p-5">
        {/* <h2>Üzenet rögzítése</h2>
        {isRecording ? (
          <p>Rögzítés... Nyomd meg a szóközt a leállításhoz.</p>
        ) : (
          <p>Nyomd meg a szóközt a rögzítés indításához.</p>
        )}
        <div>
          <h2>Átirat</h2>
          <p>{transcript}</p>
        </div>
        <div>
          <h2>Generált válasz</h2>
          <p>{response}</p>
        </div> */}
        <h2 className="text-orange-400 text-lg">Havi bevétel</h2>
        <h1 className="text-3xl font-bold">
          Vedd vissza <br /> a kreatív <br /> irányítást
        </h1>
        <p className="text-sm text-gray-400 mt-[10px]">
          A professzionális platform
        </p>
        <button className=" bottom-5 right-5 bg-orange-400 py-2 px-4 mt-[15px] justify-between text-white rounded-lg flex items-center">
          Szerezd meg most a prémiumot
          <IoArrowForwardOutline className="ml-2" />
        </button>
        <div className="flex flex-col h-screen justify-between border  mt-10 border-gray-300 rounded-md">
          {/* Felső kártya */}
          <div className="border border-gray-300 rounded-md p-4 shadow-md mb-4">
            <h2 className="text-orange-400 font-bold text-lg">
              Chessvia ChatGPT
            </h2>
            <p>Kérd meg a GPT-t, hogy mondja meg a következő lépésed</p>
          </div>

          {/* Alsó kártya rögzítéssel */}
          <div className="border border-gray-300 rounded-md p-4  shadow-md">
            {/* Rögzítő kártya */}
            <div className="border border-gray-300 rounded-md p-4 shadow-md">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-lg font-semibold">Rögzítés</h2>
                {isRecording ? (
                  <FaStop
                    className="text-red-500 cursor-pointer"
                    onClick={toggleRecording}
                  />
                ) : (
                  <FaMicrophone
                    className="text-green-500 cursor-pointer"
                    onClick={toggleRecording}
                  />
                )}
              </div>
              <p>
                {isRecording
                  ? "Rögzítés folyamatban..."
                  : "Kattints a mikrofon ikonra a rögzítés indításához."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
