
interface SampleProps {
  kilomemters: number;
}
const SampleComponent = ({ kilomemters }: SampleProps) => {
  function kilometersToText(n: number): string {
    const kee = Math.floor(n)
    const meters = (n*1000)%1000;
    return `${kee} kilometers and ${meters} meters`;
  }
  return <div>  {kilometersToText(kilomemters)}</div>;
};

export default SampleComponent;
