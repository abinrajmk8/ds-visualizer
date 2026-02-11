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
        <div>
            <h2>Bubble Sort Visualizer</h2>
            <button onClick={()=>generateArray()} disabled={isSorting}>
                Generate Array
            </button>
            <button onClick={startBubbleSort} disabled={isSorting || array.length ===0}>
                Sort
            </button>
            <button
            onClick={togglePause}
            disabled={!isSortingRef.current}
            >
                {isPaused? "Resume" : "Pause"}
            </button>


            {/* speed slider */}
            <div style = {{marginTop:"10px"}}>
                <label >Speed : </label>
                <input
                type="range"
                min="50"
                max="800"
                value={speedRef.current}
                onChange={ (e) => {
                    speedRef.current = Number(e.target.value);
                    setSpeed(Number(e.target.value));
                }}
                />

            </div>

            {/* size slider */}
            <div style = {{marginTop:"10px"}}>
                <label >Size:</label>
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
                 />
            </div>

            <div style={
                {
                display : "flex",
                alignItems : "end",
                gap : "5px",
                height : "300px",
                marginTop:"20px",
                }
            }
            >
                {array.map((value , index ) =>(

                    <div
                    key ={index}
                    style={
                        {
                            width: `${BAR_WIDTH}px`,
                            height: `${value*2}px`,
                            background:colors[index],
                            transition:"0.2s",
                            display:"flex",
                            alignItems:"end",
                            justifyContent:"center",
                            fontSize:"12px",
                            color:"white",
                            fontWeight:"bold",

                        }
                    }
                    >{value}
                    </div>
                ))}
            </div> 
            {/* index labels */}
            <div
                style = {{
                    display:"flex",
                    justifyContent : "center",
                    gap : "5px",
                    marginTop:"5px",
                }}
                >
                    {array.map((_,index)=>(
                        <div
                            key={index}
                            style={{
                                width:`${BAR_WIDTH}px`,
                                textAlign:"center",
                                fontSize:"12px",
                                color:"#444",
                            }}
                        >
                            {index}
                        </div>
                    ))}
            </div>
        
        </div>
    );
}
export default BubbleSort;