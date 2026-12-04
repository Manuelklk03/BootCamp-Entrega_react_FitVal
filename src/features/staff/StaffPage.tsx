import { useState } from "react";
import { useDeleteClassMutation, useGetClassesQuery } from "../../app/api";
import { getErrorMessage } from "../../app/apiError";
import { formatDate } from "../../app/format";
import type { GymClass } from "../../app/types";
import { Loading } from "../../components/ui/Loading";
import { CreateClassForm } from "./CreateClassForm";
import styles from "./StaffPage.module.css";

export function StaffPage() {
  const { data: classes = [], isLoading, isError } = useGetClassesQuery("");
  const [deleteClass, { isLoading: isDeleting }] = useDeleteClassMutation();
  const [deleteError, setDeleteError] = useState<string | null>(null);

  async function remove(gymClass: GymClass) {
    setDeleteError(null);
    try {
      await deleteClass(gymClass.id).unwrap();
    } catch (error) {
      setDeleteError(`«${gymClass.activity}»: ${getErrorMessage(error)}`);
    }
  }

  return (
    <>
      <h1>Panel del personal</h1>
      <div className={styles.layout}>
        <CreateClassForm />
        <div className={styles.table}>
          {deleteError && <p className="error" role="alert">{deleteError}</p>}
          {isLoading && <Loading text="Cargando clases..." />}
          {isError && <p className="error" role="alert">No se han podido cargar las clases.</p>}
          {!isLoading && !isError && (
            <table>
              <thead>
                <tr>
                  <th scope="col">Actividad</th>
                  <th scope="col">Día y hora</th>
                  <th scope="col">Sala</th>
                  <th scope="col">Plazas</th>
                  <th scope="col">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {classes.map((gymClass) => (
                  <tr key={gymClass.id}>
                    <td>{gymClass.activity}</td>
                    <td>{formatDate(gymClass.startsAt)}</td>
                    <td>{gymClass.room}</td>
                    <td>{gymClass.spots}</td>
                    <td>
                      <button type="button" className={styles.delete} disabled={isDeleting} onClick={() => remove(gymClass)}>
                        Borrar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </>
  );
}
