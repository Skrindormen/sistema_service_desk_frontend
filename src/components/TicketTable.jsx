import { useEffect, useState } from "react";
import { formatTicketStatusAge, getTicketStatusReference } from "../utils/ticketStatusAge";

function slug(value) {
  return (value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\s+/g, "-");
}

export default function TicketTable({ tickets, loading, onOpen, emptyMessage, requesterNames }) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  if (loading) return <p className="empty-state">Carregando chamados...</p>;
  if (!tickets.length) return <p className="empty-state">{emptyMessage}</p>;

  return (
    <>
      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Chamado</th><th>Solicitante</th><th>Tipo</th><th>Nível</th><th>Prioridade</th><th>Status</th><th><span title="Estimativa baseada na data de atualização informada pela API.">Tempo no status</span></th><th aria-label="Ações"></th></tr>
          </thead>
          <tbody>
            {tickets.map((ticket) => (
              <tr key={ticket.id}>
                <td><div className="ticket-title-cell"><strong>#{ticket.id} · {ticket.titulo}</strong><small>{ticket.descricao}</small></div></td>
                <td className="requester-cell">{requesterNames?.get(String(ticket.id_solicitante)) || "Usuário #" + ticket.id_solicitante}</td>
                <td>{ticket.tipo}</td>
                <td>{ticket.nivel_atendimento || "—"}</td>
                <td><span className={"badge priority-" + slug(ticket.prioridade)}>{ticket.prioridade}</span></td>
                <td><span className={"badge status-" + slug(ticket.status)}>{ticket.status}</span></td>
                <td><time className="status-age" dateTime={getTicketStatusReference(ticket) || undefined}>{formatTicketStatusAge(ticket, now)}</time></td>
                <td><button className="button button-muted button-small" type="button" onClick={() => onOpen(ticket)}>Ver chamado</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="field-help status-age-note">O tempo usa <code>updated_at</code> (ou a data de abertura como alternativa). A API não diferencia uma mudança de status de outras atualizações do chamado.</p>
    </>
  );
}
