import { useGetVersion } from "@/hooks/useGetVersion";

export function HomePage() {
  const { data: versionInfo, isLoading, error } = useGetVersion();

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-5">
        <h1 className="text-2xl font-semibold text-gray-700">Loading...</h1>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-5">
        <h1 className="text-2xl font-semibold text-red-600 mb-4">Error loading version</h1>
        <p className="text-gray-600">{(error as Error).message}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-5">
      <h1 className="text-4xl font-bold text-gray-800 mb-8">SaaS Template</h1>
      <div className="bg-white p-8 rounded-lg shadow-md min-w-[300px]">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">API Version</h2>
        {versionInfo && (
          <div className="space-y-2">
            <p className="text-gray-600">
              <span className="font-medium">Name:</span> {versionInfo.name}
            </p>
            <p className="text-gray-600">
              <span className="font-medium">Version:</span> {versionInfo.version}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
