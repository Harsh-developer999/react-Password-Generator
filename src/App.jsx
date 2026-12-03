
import { useCallback, useEffect, useRef, useState} from 'react'
import './App.css'

function App() {
  const [length, setlength] = useState(8);
  const [numberAllowed, setnumberAllowed] = useState(false);
  const [charAllowed, setcharAllowed] = useState(false);
  const [Password, setPassword] = useState("");
  const [bgcolor, setbgcolor] = useState("bg-gray-800");
  const [history, sethistory] = useState([]);

  //use refhook to copy element
  const passref = useRef(null);

  const PasswordGenerator = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if(numberAllowed) str += "0123456789"
    if(charAllowed) str += "/%*&#$@~"

    for(let i=0; i<length; i++)
    {
      let char = Math.floor(Math.random() * str.length);

      pass += str.charAt(char);
    }
    setPassword(pass);
    

  }, [length, numberAllowed, charAllowed, setPassword]);

  const copypasstoclipboard = useCallback(() => {
    passref.current?.select();
    window.navigator.clipboard.writeText(Password)
    if(Password)
    {
      sethistory((prev) => {
        const newhistory = [Password, ...prev];
        return newhistory.slice(0, 5);
      });
    }
  }, [Password])
  useEffect(() => {
    PasswordGenerator()
  },[length, numberAllowed, charAllowed, PasswordGenerator]);

    return(
        <div className={`w-full h-screen ${bgcolor} flex justify-center flex-col md:flex-row gap-6 items-center p-4 transition-all duration-200`}>
          <div className="w-full max-w-md bg-gray-600 shadow-2xl  rounded-xl p-6 border border-gray-500 text-orange-500 ">
              <h1 className="text-white text-lg font-bold mb-4 text-center">Advanced Password Generator</h1>
              {/* //input box */}
            <div className="flex shadow-md rounded-xl overflow-hidden mb-5">
                <input type=
                "text"
                placeholder="Password-Generated"
                value ={Password}
                ref = {passref}
                readOnly
                className="w-full bg-white px-4 py-2.5 text-sm text-gray-800 font-semibold
                border border-blue-400 outline-none"
                />
                <button
                onClick ={copypasstoclipboard} 
                className="px-4 py-3 bg-blue-600 text-white text-md font-semibold
                hover:bg-blue-500 active:scale-95 transition-all cursor-pointer">Copy</button>
                </div>
                {/* //bottom section slidebar and checkbox */}
                <div className ="flex flex-col gap-4 text-md font-md text-white">
                    {/* //sliders */}
                    <div className="flex items-center justify-between bg-gray-800/50
                    rounded-md border border-gray-600/30">
                        <label className="flex items-center gap-2">
                            <span>Length:</span>
                            <span className="text-orange-400 font-bold">{length}</span>
                        </label>
                        <input type ="range"
                        min ={6}
                        max = {20}
                        value ={length}
                        onChange ={(e) => setlength(Number(e.target.value))}
                        className="cursor-pointer accent-orange-500 w-32"/>
                    </div>
                    {/* //checkbox */}
                    <div className="flex items-center justify-around bg-gray-800/50 p-3
                    rounded-lg border border-gray-600/30">
                        <label className="flex items-center select-none gap-2 cursor-pointer">
                            <input type ="checkbox"
                            checked ={numberAllowed}
                            onChange = {() => setnumberAllowed((prev) => !prev) }
                            className="w-4 h-4 accent-orange-500 cursor-pointer"
                            />
                            <span>Numbers</span>
                        </label>
                         <label className="flex items-center gap-2 cursor-pointer select-none">
                        <input type="checkbox"
                        checked ={charAllowed}
                        onChange = {() => setcharAllowed((prev) => !prev) } 
                        className="w-4 h-4 accent-orange-500 cursor-pointer" />
                        <span>Characters</span>
                        </label>
                    </div>
                    <button
                    onClick ={PasswordGenerator}
                    className='
                    w-full mt-2 rounded-xl text-white bg-green-700 
                    font-semibold py-2 hover:bg-green-600
                    transition-all hover:scale-95
                    cursor-pointer'>🔄 Re-Generate</button>
                </div>
            </div>
            {/* //right side box */}
            <div className='w-72 max-w-md bg-white rounded-2xl shadow-md p-6
             border-gray-400  min-h-300px'>
              <h2 className='text-center border-b-2 p-2 text-md
               text-gray-800 font-bold mb-4'>🎨 Theme Color Customizer</h2>
              <button
                onClick ={() => setbgcolor("bg-gray-800")}
               className='px-3 py-1.5 rounded-xl border-none text-white  text-sm bg-gray-800
              font-semibold transition-all cursor-pointer hover:bg-gray-500 hover:scale-95'>
                Default
                </button>
              <button
               onClick={() => setbgcolor("bg-slate-900")}
               className='px-3 py-1.5 rounded-xl ml-1 text-white bg-slate-900
                text-sm font-semibold transition-all cursor-pointer
               hover:scale-95'
                >
              Midnight Blue
              </button>
              <button
               onClick={() => setbgcolor("bg-green-700")}
               className='px-4 py-2 rounded-xl mt-1 text-white bg-green-900
               text-sm font-semibold transition-all cursor-pointer
                hover:bg-green-700 hover:scale-95'
                >
              Green
              </button>
              
              <h2 className='mb-3 pb-2 mt-1 text-gray-800 font-bold 
               text-md text-center border-b'>📋 Copied Passwords (Last 5)</h2>
              {history.length === 0 ? (
              <p className="text-sm text-gray-400 italic
               text-center py-2">No passwords copied yet. Click 'Copy' to track history!</p>
               ) : (
              <div className="flex flex-col gap-2">
              {history.map((item, index) => (
                <div 
                key={index} 
                className="bg-gray-100 mt-2 text-gray-700 px-3 py-1.5 rounded-lg text-xs font-mono flex justify-between border"
               >
             <span>{item}</span>
             <span className ="text-[10px] bg-blue-100
              text-blue-700 font-bold px-1.5 py-0.5 rounded-md uppercase">#{index + 1}</span>
            </div>
             ))}
              </div>
              )}
              {history.length > 0 && (
          <button 
            onClick={() => sethistory([])}
            className="w-full text-center text-xs text-red-500
             font-semibold mt-4 hover:underline cursor-pointer"
          >
           Clear History
          </button>
        )}
             </div>
             </div>
    )
  }

export default App

