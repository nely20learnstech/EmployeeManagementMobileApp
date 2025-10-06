type Props = {
    handleDelete: (id: number | string )=> Promise<void>;
    id: number | string;
}


export const handleDeleteClick = ({handleDelete, id}: Props) => {
    const confirmDelete = window.confirm(
      "Voulez-vous vraiment supprimer cet employé ?"
    );

    if (confirmDelete)
    {
      handleDelete(id)
    }
  }