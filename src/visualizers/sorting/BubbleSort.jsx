import { useState,useRef } from "react";

function BubbleSort(){
    const [array , setArray] = useState([]);
    const [colors ,setColors] = useState([]);
    const [speed ,setSpeed] = useState(300);
    const [size,setSize] = useState(5);
    const speedRef = useRef(300);
    const isSortingRef = useRef(false);
    const isPausedRef = useRef(false);
    const [isPaused , setIsPaused] = useState(false);
    const BAR_WIDTH = 35; 
    const [isSorting,setIsSorting] = useState(false);

    const delay = (ms) => new Promise(resolve => setTimeout(resolve,ms));
    const waitIfPaused = async () =>{
        while ( isPausedRef.current){
            await delay(100);
        }
    }
    const togglePause = () =>{
        isPausedRef.current = !isPausedRef.current;
        setIsPaused(isPausedRef.current)
    }
    const generateArray = (CustomSize = size) =>{
        const temp = [];
        for ( let i = 0 ; i < CustomSize ; i++){
            temp.push(Math.floor(Math.random()*100)+10);
        }
        setArray(temp);
        setColors(new Array(size).fill("blue"));
        console.log(temp);
    }
    const highlight = (index1, index2,color,colorArr,setColors)=> {
        const newColors = [...colorArr];
        newColors[index1] = color;
        newColors[index2] = color;
        setColors(newColors);
        return newColors;
    }
    const resetColors = (index1,index2,colorArr,setColors) => {
        const newColors = [...colorArr];
        if (newColors[index1]!=="green") newColors[index1] = "blue";
        if (newColors[index2]!=="green") newColors[index2] = "blue";
        setColors(newColors);
        return newColors
    }
    const startBubbleSort = async () => {
        setIsSorting(true);
        isSortingRef.current = true
        isPausedRef.current = false;
        let arr = [...array];
        let colorArr = [...colors]
        for (let i = 0; i < arr.length-1 ; i++){
            for (let j=0;j<arr.length-i-1;j++){
                await delay(900-speedRef.current);
                // comparing 
                await waitIfPaused();
                colorArr = highlight(j,j+1,"yellow",colorArr, setColors);
                await delay(900-speedRef.current);
                await waitIfPaused();



                if (arr[j] > arr[j+1]){
                   colorArr =  highlight(j,j+1,"red",colorArr, setColors);
                    await delay(900-speedRef.current);
                    let temp = arr[j];
                    arr[j] = arr[j+1];
                    arr[j+1] = temp;

                    setArray([...arr]);
                }
                await waitIfPaused();
               colorArr =  resetColors(j,j+1,colorArr, setColors);
            }
            await waitIfPaused();
            const finalColors = [...colorArr];
            finalColors[arr.length-i-1] = "green";
            setColors(finalColors);
            colorArr = [...finalColors];
        }
        const finalColors2 = [...colorArr];
        finalColors2[0] = "green";
        setColors(finalColors2);
        colorArr = [...finalColors2];
        setIsSorting(false);
        isSortingRef.current = false;
        isPausedRef.current = false;
        setIsPaused(false);

    };
    return (
        <div className="flex flex-col items-center mt-8 p-4 text-white">
            <h2 className="text-2xl font-bold mb-4">Bubble Sort Visualizer</h2>

            {/* buttons */}
            <div className="flex gap-3 mb-4">

            <button
            onClick={()=>generateArray()} 
            disabled={isSorting}
            className="px-4 py-2 bg-blue-600 text-white rounded shadow disabled:opacity-50"
            >
            Generate Array
            </button>

            <button
            onClick={startBubbleSort}
            disabled={isSorting || array.length ===0}
            className="px-4 py-2 bg-green-600 text-white rounded shadow disabled:opacity-50"
            >
                Sort
            </button>

            <button
            onClick={togglePause}
            disabled={!isSortingRef.current}
            className="px-4 py-2 bg-yellow-600 text-white rounded shadow disabled:opacity-50"
            >
                {isPaused? "Resume" : "Pause"}
            </button>
            </div>

            {/* sliders */}

            <div className="flex gap-12 mb-4">
            {/* speed slider */}
            <div className="flex flex-col item-center">
                <span className="text-sm font-medium mb-1">Speed</span>
                <input
                type="range"
                min="50"
                max="800"
                value={speedRef.current}
                onChange={ (e) => {
                    speedRef.current = Number(e.target.value);
                    setSpeed(Number(e.target.value));
                    
                }}
                className="w-40 accent-blue-600"
                />

            </div>

            {/* size slider */}
            <div className="flex flex-col items-center">
                <span  className="text-sm front-medium mb-1">Size:</span>
                <input
                 type="range"
                 min = "2"
                 max = "20"
                 value = {size}
                 onChange={(e)=> {
                    setSize(Number(e.target.value));
                    generateArray(Number(e.target.value));
                 }}
                 disabled={isSorting}
                 className="w-40 accent-green-600"
                 />
             </div>
            </div>

            {/* bar box */}
            <div className="p-4 rounded-lg shadow w-full max-w-4xl border border-gray-600">
                <div className="flex items-end justify-center gap-2 h-72">
                {array.map((value , index ) =>(
                    <div
                    key ={index}
                    className="flex justify-center items-end font-bold text-white transition-all"
                    style={
                        {
                            width: `${BAR_WIDTH}px`,
                            height: `${value*2}px`,
                            background:colors[index],

                        }
                    }
                    >{value}
                    </div>
                ))}
            </div> 
            {/* index row */}
            <div className="flex justify-center gap-2 mt-2">
                    {array.map((_,index)=>(
                        <div
                            key={index}
                            className="text-center text-sm text-gray-400"
                            style={{
                                width:`${BAR_WIDTH}px`,
                            }}
                        >
                            {index}
                        </div>
                    ))}
            </div>
            </div>

            {/* algorithm */}
            <div className="mt-10 max-w-4xl mx-auto p-6 rounded-lg bg-gray-800 text-white shadow-lg">
                <h3 className="text-xl font-bold mb-3">Algorithm</h3>
                <p className="mb-3">
                    Bubble Sort repeatedly steps through the list, compares adjacent elements 
                    and swaps them if they are in the wrong order. This process is repeated 
                    until the array becomes fully sorted.
                </p>
                <ol className="list-decimal ml-6 space-y-2">
                    <li>Compare the current element with the next one.</li>
                    <li>If the current element is greater, swap them.</li>
                    <li>Move to the next pair and repeat.</li>
                    <li>After each full pass, the largest unsorted element “bubbles” to the end.</li>
                    <li>Reduce the range and repeat until no swaps are needed.</li>
                </ol>
            </div>

        
        </div>

    );
}
export default BubbleSort;