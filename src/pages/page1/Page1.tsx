import { useParams } from "react-router-dom"

export default function Page1() {
    const { id } = useParams();

    return (<div>PAGE1 {id ?? 'id não informado'}</div>)
}