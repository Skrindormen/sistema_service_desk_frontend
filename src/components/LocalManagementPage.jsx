import PaginationControls from "./PaginationControls";
import { frontendLabName } from "../utils/labLocations";

export default function LocalManagementPage({
  locals, loading, pagination, editingId, form, submitting,
  onRefresh, onEdit, onCancelEdit, onFormChange, onSave, onDeactivate, onPage,
}) {
  return (
    <>
      <section className="welcome-row">
        <div>
          <p className="eyebrow">ADMINISTRAÇÃO</p>
          <h1>Gestão de <span>locais</span></h1>
          <p>Cadastre laboratórios, salas e outros locais da universidade.</p>
        </div>
      </section>

      <section className="panel detail-card local-form-card">
        <div className="panel-heading">
          <div><p className="eyebrow">{editingId ? "EDIÇÃO" : "NOVO LOCAL"}</p><h2>{editingId ? "Editar local" : "Cadastrar local"}</h2></div>
        </div>
        <form className="local-form" onSubmit={onSave}>
          <label className="field">
            <span>Nome do local</span>
            <input name="nome" value={form.nome} onChange={onFormChange} maxLength={100} required disabled={submitting} placeholder="Ex.: Laboratório de Informática 1" />
          </label>
          <label className="field">
            <span>Descrição</span>
            <input name="descricao" value={form.descricao} onChange={onFormChange} maxLength={255} disabled={submitting} placeholder="Informações adicionais (opcional)" />
          </label>
          <div className="local-form-actions">
            {editingId && <button className="button button-muted" type="button" onClick={onCancelEdit} disabled={submitting}>Descartar</button>}
            <button className="button button-primary" type="submit" disabled={submitting}>
              {submitting ? "Salvando..." : editingId ? "Salvar edição" : "Cadastrar local"}
            </button>
          </div>
        </form>
        <p className="field-help local-form-hint">O nome aceita até 100 caracteres e a descrição até 255, conforme a API.</p>
      </section>

      <section className="panel table-panel local-table-panel">
        <div className="panel-heading">
          <div><p className="eyebrow">LOCAIS ATIVOS</p><h2>Locais cadastrados</h2></div>
          <button className="text-button" type="button" onClick={onRefresh} disabled={loading || submitting}>Atualizar lista</button>
        </div>
        {loading ? <p className="empty-state">Carregando locais...</p> : locals.length ? (
          <div className="table-wrap">
            <table>
              <thead><tr><th>Nome</th><th>Descrição</th><th>Status</th><th></th></tr></thead>
              <tbody>{locals.map((local) => (
                <tr key={local.id}>
                  <td><strong>{frontendLabName(local)}</strong></td>
                  <td>{local.descricao || "—"}</td>
                  <td><span className="user-status user-status-active">Ativo</span></td>
                  <td className="table-actions">
                    <button className="button button-muted button-small" type="button" onClick={() => onEdit(local)} disabled={submitting}>Editar</button>
                    <button className="button button-danger button-small" type="button" onClick={() => onDeactivate(local)} disabled={submitting}>Desativar</button>
                  </td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        ) : <p className="empty-state">Nenhum local cadastrado nesta página.</p>}
        <PaginationControls itemLabel="locais" page={pagination.page} totalPages={pagination.totalPages} total={pagination.total} onChange={onPage} />
      </section>
    </>
  );
}
