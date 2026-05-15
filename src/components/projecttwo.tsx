const Projecttwo = () => {
  return (
    <section className="min-h-screen bg-black">
      <div className="flex flex-col justify-center items-center  gap-6">
        <div className="bg-gray-900 p-6 py-1  w-150 mt-10 shadow-lg hover:scale-105 transform transition duration-300">
          <h3 className="text-xl text-white  justify-center flex mt-8 font-semibold mb-2">PortFolio</h3>
          <p className="text-gray-400 mb-4 p-5">
            "I created this portfolio to bridge the gap between creative design
            and powerful technology. My goal was to build a digital space that
            isn't just a resume, but a fast, interactive experience for anyone
            who visits." The Tech Stack I chose these specific tools to ensure
            the best performance:
            <p>
              {" "}
              <span className="text-purple-500">
                {" "}
                Next.js & TypeScript:{" "}
              </span>{" "}
              Next.js makes the pages load instantly, and TypeScript helps me
              write clean, error-free code.
            </p>
            <p>
              {" "}
              <span className="text-purple-500"> Tailwind CSS:</span> It allows
              me to create a modern, "Mobile-First" design, meaning the site
              looks beautiful on a small phone or a large monitor.
            </p>
            <p>
              <span className="text-purple-500"> Supabase:</span> It handles all
              the data and backend needs securely, making the website much more
              than just a static page.
            </p>
          </p>
        </div>{" "}
        <div className="flex justify-center flex-col items-center gap-4">
          <div>
          <p className="text-white font-bold">you can see the portfolo below</p>
          </div>
        <div>
          <p>
            <a href="https://zarlish-project.vercel.app/" className="text-purple-500 hover:text-white">click here</a>
          </p>
          </div>
          
        </div>
      </div>
    </section>
  );
};
export default Projecttwo;
