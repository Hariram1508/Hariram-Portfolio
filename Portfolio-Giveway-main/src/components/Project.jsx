const Project = () => {
  return (
    <div id="project" className="bg-[#ffffff] min-h-screen flex items-center">
      <div className="max-w-[90%] md:max-w-[75%] mx-auto font-inter space-y-10 py-10">
        {/* Header */}
        <h1 className="text-4xl md:text-5xl font-bold text-center text-[rgb(10,10,10)]">
          My Projects
        </h1>

        {/* Project 1 and 2 in one row */}
        <div className="flex flex-col md:flex-col gap-10">
          {/* PetPals Project */}
          <div className="w-full md:w-1/2 flex flex-col items-center bg-[#F2EFE5] p-6 rounded-2xl shadow-lg">
            <h1 className="text-[rgb(10,10,10)] font-extrabold text-[32px] mb-4">
              CarePulse Hospital Management
            </h1>
            <p className="text-lg text-gray-700 mb-4">
              Full-stack healthcare platform with role-based JWT auth (Patient, Doctor, Admin),
              specialist search, appointment booking, and digital prescriptions. React 19,Tailwind CSS, Node.js, Express, MongoDB.
            </p>
            <a
              href="https://hospital-management-system-pink-ten.vercel.app/"
              className="text-[#100b0a] font-bold text-lg hover:underline">
              Live Demo
            </a>
          </div>

          {/* Biosta AI Project */}
          <div className="w-full md:w-1/2 flex flex-col place-self-end bg-[#F2EFE5] p-6 rounded-2xl shadow-lg">
            <h1 className="text-center text-[rgb(10,10,10)] font-extrabold text-[32px] mb-4">
              ShopSphere E-Commerce
            </h1>
            <p className="text-lg text-gray-700 mb-4">
              Responsive online storefront built with Next.js and TypeScript featuring product catalog cards, persistent cart,
              checkout flow, and MongoDB APIs. Next.js, TypeScript, Tailwind CSS, MongoDB.
            </p>
            <a
              href="https://shopsphere-ecommerce-chi-teal.vercel.app/"
              className="text-[#100b0a] text-center font-bold text-lg hover:underline"
            >
              Live Demo
            </a>
          </div>
        </div>
        <div className="flex flex-col md:flex-col gap-10">
          {/* PetPals Project */}
          <div className="w-full md:w-1/2 flex flex-col items-center bg-[#F2EFE5] p-6 rounded-2xl shadow-lg">
            <h1 className="text-[rgb(10,10,10)] font-extrabold text-[32px] mb-4">
              Vehicle Rental System
            </h1>
            <p className="text-lg text-gray-700 mb-4">
              MERN vehicle rental app with search, type and price filters, date-range
              booking with automatic price calculation, double-booking check, and admin panel.
              React, Tailwind CSS, Node.js, Express, MongoDB
            </p>
            <a
              href="https://vehicle-rental-system-zbvi.vercel.app/"
              className="text-[#100b0a] font-bold text-lg hover:underline"
            >
              Live Demo
            </a>
          </div>

         
        </div>

        {/* Project 3 and 4 in one row */}
        <div className="flex flex-col md:flex-col gap-10 mt-10">
          {/* CoderLobby Project */}
          <div className="w-full md:w-1/2 flex flex-col place-self-end items-center bg-[#F2EFE5] p-6 rounded-2xl shadow-lg">
            <h1 className="text-[rgb(10,10,10)] font-extrabold text-[32px] mb-4">
              Library Management System
            </h1>
            <p className="text-lg text-gray-700 mb-4">
              Role-based library management platform with JWT auth, searchable book catalog,
              borrow/return due-date tracking, and member/admin dashboards.
              React, Tailwind CSS, Node.js, Express, MongoDB
            </p>
            <a
              href="https://library-management-peach-alpha.vercel.app/"
              className="text-[#100b0a] font-bold text-lg hover:underline"
            >
              Live Demo
            </a>
          </div>

          {/* Cinerate Project */}
          <div className="w-full md:w-1/2 flex flex-col  bg-[#F2EFE5] p-6 rounded-2xl shadow-lg">
            <h1 className="text-center text-[rgb(10,10,10)] font-extrabold text-[32px] mb-4">
              Student Attendance System
            </h1>
            <p className="text-lg text-gray-700 mb-4">
             Attendance tracker with daily status marking, low-attendance (75%) 
              alerts, date-range percentage analytics, and Excel CSV export.
              React, Tailwind CSS, Node.js, Express, MongoDB
            </p>
            <a
              href="https://client-seven-mu-67.vercel.app/"
              className="text-center text-[#100b0a] font-bold text-lg hover:underline"
            >
              Live Demo
            </a>
          </div>
        </div>

        {/* Project 5 and 6 in one row */}
        <div className="flex flex-col md:flex-col gap-10 mt-10">
          {/* React Weather Pro Project */}
          <div className="w-full md:w-1/2 flex flex-col place-self-end items-center bg-[#F2EFE5] p-6 rounded-2xl shadow-lg">
            <h1 className="text-[rgb(10,10,10)] font-extrabold text-[32px] mb-4">
              LIFEFLOW-BLOOD-BANK
            </h1>
            <p className="text-lg text-gray-700 mb-4">
              A comprehensive blood bank management system with donor registration,
              blood inventory tracking, and request management.
              React, Tailwind CSS, Node.js, Express, MongoDB
            </p>
            <a
              href="https://lifeflow-blood-bank-vert.vercel.app/"
              className="text-[#100b0a] font-bold text-lg hover:underline"
            >
              Live Demo
            </a>
          </div>

          {/* Landing Pages Bundle */}
          <div className="w-full md:w-1/2 flex flex-col  bg-[#F2EFE5] p-6 rounded-2xl shadow-lg">
            <h1 className="text-center text-[rgb(10,10,10)] font-extrabold text-[32px] mb-4">
              Smart Restaurant Management
            </h1>
            <p className="text-lg text-gray-700 mb-4">
              Full-stack restaurant web application with authentication, menu management, table booking,
              and food ordering workflows. React, Node.js, Express, MongoDB
            </p>
            <a
              href="https://restaurant-management-sepia-one.vercel.app/ "
              className="text-center text-[#100b0a] font-bold text-lg hover:underline"
            >
              Live Demo
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Project;
