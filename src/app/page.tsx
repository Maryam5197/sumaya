import Image from "next/image";

const Home = () => {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-blue-50 p-12">
      <h1 className="text-5xl font-bold text-blue-700 mb-6">Home Page</h1>

      <Image
        src="/home.jpg"
        alt="Home"
        width={700}
        height={400}
        className="rounded-xl shadow-lg mb-6"
      />

      <p className="text-gray-700 text-center max-w-5x1">
        Welcome to the Home page of this project.  
        Explore the About page to know more, or visit the Contact page to reach us.
      </p>
    </main>
  );
};

export default Home;
