import { useState, useCallback, useEffect, useRef } from 'react'



function App() {

  const [length, setLength] = useState(8);
  const [nums, setNums] = useState(false);
  const [charac, setCharac] = useState(false);
  const [password, setPassword] = useState("");

  //useRef hook for more optimized result
  const passRef = useRef(null);

  //password generator function
  const passGen = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (nums) str += "0123456789"
    if (charac) str += "!@#$%^&*_~`\/:;<>"

    for (let i = 1; i <= length; i++) {
      let ele = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(ele);
    }
    setPassword(pass);
  }, [length, nums, charac, setPassword]) //only invokes when any of the dependency affects

  const copyPass = useCallback(() => {
    passRef.current?.select()
    window.navigator.clipboard.writeText(password)
  }, [password])

  useEffect(() => {
    passGen();
  }, [length, nums, charac, passGen]);

  return (
    <>
      {/* full screen background image */}
      <div
        className="flex min-h-screen w-full flex-col justify-center gap-8 bg-cover bg-center bg-no-repeat px-6 text-white sm:px-12 lg:px-24"
        style={{ backgroundImage: "url('/bg.jpg')" }}>

        {/* title */}
        <h1 className="text-4xl font-bold tracking-tight text-[#EAFBFF] drop-shadow-[0_0_18px_rgba(56,189,248,0.6)] md:text-5xl">
          Password generator
        </h1>

        {/* glass card */}
        <div className="w-full max-w-md rounded-2xl border border-cyan-300/20 bg-[#102B46]/70 p-6 shadow-[0_0_40px_rgba(34,211,238,0.25)] backdrop-blur-md">

          {/* password box and copy button */}
          <div className="flex items-center gap-3">
            <input type="text"
              value={password}
              className="min-w-0 flex-1 rounded-lg border border-cyan-300/30 bg-black/40 px-4 py-3 font-mono text-lg tracking-wider text-cyan-200 outline-none placeholder:text-cyan-200/40 focus:border-cyan-300"
              placeholder="Password"
              readOnly
              //password ref store from input 
              ref={passRef}>
            </input>
            <button
              className="shrink-0 cursor-pointer rounded-lg bg-cyan-400 px-5 py-3 font-semibold text-slate-900 transition hover:bg-cyan-300 active:scale-95"
              onClick={copyPass}
            >Copy</button>
          </div>

          <div className="mt-6 flex flex-col gap-4 text-sm text-[#EAFBFF]">

            {/* length */}
            <div className="flex items-center gap-3">
              <input type="range"
                min={8}
                max={20}
                value={length}
                className="w-full cursor-pointer accent-cyan-400"
                onChange={(e) => { setLength(e.target.value) }}>
              </input>
              <label className="whitespace-nowrap font-medium">Length : {length}</label>
            </div>

            {/* number and character options */}
            <div className="flex flex-wrap gap-x-8 gap-y-3">

              {/* number */}
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  defaultChecked={nums}
                  id="num"
                  className="h-4 w-4 cursor-pointer accent-cyan-400"
                  onChange={() => {
                    setNums((prev) => !prev);
                  }}></input>
                <label htmlFor="num" className="cursor-pointer select-none">Numbers</label>
              </div>

              {/* character */}
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  defaultChecked={charac}
                  id="char"
                  className="h-4 w-4 cursor-pointer accent-cyan-400"
                  onChange={() => {
                    setCharac((prev) => !prev);
                  }}></input>
                <label htmlFor="char" className="cursor-pointer select-none">Symbols</label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default App