import { useSearchParams } from "react-router";
import { useGetClassesQuery } from "../../app/api";
import { Loading } from "../../components/ui/Loading";
import { ClassCard } from "./ClassCard";
import styles from "./ClassesPage.module.css";

export function ClassesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activity = searchParams.get("activity") ?? "";
  const { currentData: classes, isFetching, isError } = useGetClassesQuery(activity);
  const isLoading = isFetching && !classes;

  function changeActivity(text: string) {
    setSearchParams(text ? { activity: text } : {});
  }

  return (
    <>
      <div className={styles.toolbar}>
        <h1>Horario de clases</h1>
        <div className={styles.search}>
          <label htmlFor="activity">Buscar actividad</label>
          <input
            id="activity"
            type="search"
            value={activity}
            onChange={(event) => changeActivity(event.target.value)}
          />
        </div>
      </div>

      {isLoading && <Loading text="Cargando clases..." />}
      {isError && <p className="error">No se han podido cargar las clases.</p>}
      {!isLoading && !isError && classes?.length === 0 && (
        <p>No hay clases de «{activity}». Prueba con otra actividad.</p>
      )}

      <div className={styles.list}>
        {classes?.map((gymClass) => <ClassCard key={gymClass.id} gymClass={gymClass} />)}
      </div>
    </>
  );
}
