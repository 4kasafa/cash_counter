import { Navbar } from "./components/index"

function App() {

  return (
    <>
      <div className="flex h-screen bg-gray-50">
        <div className="flex-1 flex flex-col overflow-hidden">
          <Navbar />
          <main className="flex-1 overflow-y-auto p-6">
            <div className="container mx-auto">
              <h2 className="text-3xl font-semibold mb-6">Welcome to Cash Counter</h2>
              <p className="text-gray-700">This is a simple cash counter application.</p>
            </div>
          </main>
        </div>
      </div>
    </>
  )
}

export default App
