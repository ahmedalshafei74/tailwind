export default function App(){
  return (
    <div className="container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {/* <h1 className="bg-[#198754] w-[50%] h-dvh text-amber-50 text-center shadow cursor-pointer">Hello , Welcome to my Website</h1> */}
      <div className="bg-red-500 h-[100px]">1</div>
      <div className="bg-blue-700 h-[100px]">2</div>
      <div className="bg-red-500 h-[100px]">3</div>
      <div className="bg-yellow-300 h-[100px]">4</div>
      <div className="bg-blue-500 h-[100px]">5</div>
      <div className="bg-black h-[100px]">6</div>
    </div>
  )
}