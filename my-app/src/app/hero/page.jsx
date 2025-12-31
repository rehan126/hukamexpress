import React from 'react'

export default function Hero() {
  return (
    <section
      className="relative w-full h-screen bg-cover bg-center"
      style={{ backgroundImage: "url('/delivery.jpeg')" }}
    >    
      <div className="absolute  inset-0 bg-blue-800/70 backdrop-blur-none"></div>

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center h-full">
        <div className="text-center  px-4">

          <p className="text-4xl sm:text-6xl font-bold text-orange-500 drop-shadow-lg">
            !آپ کا حکم….. ہم حاضر
          </p>

          <p className="mt-5 text-lg sm:text-2xl text-white drop-shadow-md leading-loose">
            نہ بازار کی دھکم پیل
            <br />نہ کورئیر کا 3 دن تک انتظار
            <br />پر آرڈر کریں <strong>HukamExpress.com</strong>
            <br />45 minutes میں parcel آپ کے پاس

          </p>

        </div>
      </div>

    </section>
  );
}
