"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

const Terms = () => {
  const router = useRouter();

  useEffect(() => {
    // Redirect to the new terms and conditions page
    router.push("/terms-and-conditions");
  }, [router]);

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-gray-600">Redirecting to Terms and Conditions...</p>
      </div>
    </div>
  );
};

export default Terms;
