import { useState } from "react"
import { set } from "react-hook-form"
import { toast } from "react-toastify"
import { tr } from "zod/v4/locales"
import NovoEmpenhosService from "../../../services/NovoEmpenhosService"
import { Button } from "gruposc-ui"
import { OrdemCompra } from "../../../types/ReenvioOrdemCompra"
import { PiArrowsClockwise } from "react-icons/pi"
import { IconButton } from "@mui/material"

type ReenvioOrdemCompraButtonProps = {
    reenvioOrdemCompra: OrdemCompra
    cancelLabel?: string
    onSuccess?: () => void
    onError?: (err: any) => void
}

export function ReenvioOrdemCompraButton({
    reenvioOrdemCompra,
    cancelLabel,
    onSuccess,
    onError
}: ReenvioOrdemCompraButtonProps) {
    const [resending, setResending] = useState(false);

    async function handleResend() {
        try {
            if (!reenvioOrdemCompra) {
                toast.error('Reenvio de ordem de compra não encontrado.');
                return;
            }
            setResending(true);

            const requestData = {
                contratoLicitacaoId: reenvioOrdemCompra.contratoLicitacaoId,
                clienteId: reenvioOrdemCompra.clienteId,
                estabelecimentoId: reenvioOrdemCompra.estabelecimentoId,
                contratoLicitacaoSeq: reenvioOrdemCompra.contratoLicitacaoSeq,
                empenhoCodigoId: reenvioOrdemCompra.empenhoCodigoId,
                tipoPedidoId: reenvioOrdemCompra.tipoPedidoId,
                clienteIdFaturamento: reenvioOrdemCompra.clienteIdFaturamento,
                ordemCompraData: reenvioOrdemCompra.ordemCompraData,
                ordemCompraUsuarioId: reenvioOrdemCompra.ordemCompraUsuarioId,
            };

            await NovoEmpenhosService.reenvioOrdemCompra(requestData);
            toast.success('Ordem de compra reenviada com sucesso.');
            onSuccess?.();
        } catch (err: any) {
            toast.error('Erro ao reenviar ordem de compra.');
            onError?.(err);
        } finally {
            setResending(false);
        }
    }

    return (
        <>
            <IconButton
                onClick={handleResend}
                disabled={resending}
            >
                <PiArrowsClockwise />
            </IconButton>
        </>
    )
}