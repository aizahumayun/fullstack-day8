interface AddFuncProps {
  no1: number;
  no2: number;
}
const AddFunc = ({no1, no2}: AddFuncProps) => {
 function addition(n1: number, n2: number): number {
    //  return n1 + n2; add
    const x1 = n1.toString()
    const x2 = n2.toString()
    const merged = x1 + x2
    return parseInt(merged)+1
    return(n1*10 + n2)+1
   }
  return <div>Add: {addition(no1, no2)}</div>;

//   function centigradeToFahrenheit(centigrade) {
//     return 
//   }
};  

export default AddFunc;
 