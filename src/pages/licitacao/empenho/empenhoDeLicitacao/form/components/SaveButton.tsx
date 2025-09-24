import { Button } from 'gruposc-ui'
import { useState } from 'react'
import { RouterLink } from '@/components'
import { toast } from 'react-toastify'
import NovoEmpenhosService from '../../../services/NovoEmpenhosService'
import { Empenho } from '../../../types/SaveEmpenho'

type EmpenhoSaveButtonProps = {
    empenho: Empenho
    itens: any[]
    documentos: any[]
    cancelHref?: string
    cancelLabel?: string
    saveLabel?: string
    onSuccess?: () => void
    onError?: (err: any) => void
    getValues?: any
}

export function EmpenhoSaveButton({
    empenho,
    itens,
    documentos,
    cancelHref,
    cancelLabel = 'Cancelar',
    saveLabel = 'Salvar',
    onSuccess,
    onError,
    getValues, 
}: EmpenhoSaveButtonProps) {
    const [saving, setSaving] = useState(false)

    async function handleSave() {
        try {
            if (!empenho) {
                toast.error('Selecione um contrato antes de salvar');
                return;
            }
            if(documentos.length === 0 && empenho.empenhoCodigoId === undefined){
                toast.error('Adicione ao menos um documento antes de salvar');
                return;
            }
            if(itens.length === 0){
                toast.error('Adicione ao menos um item antes de salvar');
                return;
            }
            let payload 
            if(getValues !== undefined){
              payload = {
                ...empenho,
                empenhoCodigoId: String(getValues("propostaIdOrigem")),
            } 
            } else {
              payload = empenho
            }
            setSaving(true)
            await NovoEmpenhosService.salvarEmpenho({ empenho:payload, itens, documentos })
            toast.success('Empenho salvo com sucesso!')
            onSuccess?.()
        } catch (err: any) {
            toast.error('Erro ao salvar empenho')
            onError?.(err)
        } finally {
            setSaving(false)
        }
    }

    return (
        <>
            {cancelHref && (
                <Button
                    component={RouterLink}
                    variant="outlined"
                    color="primary"
                    href={cancelHref}
                >
                    {cancelLabel}
                </Button>
            )}

            <Button
                variant="contained"
                color="primary"
                onClick={handleSave}
                disabled={saving}
            >
                {saving ? 'Salvando...' : saveLabel}
            </Button>
        </>
    )
}
