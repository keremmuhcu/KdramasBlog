import ListCard from "./ListCard";

const ListGrid = ({lists}) => {
  return (
    <div className="flex flex-col gap-4">
      {lists.map((list, index) => (
        <ListCard key={list.slug} list={list} index={index} />
      ))}
    </div>
  );
};

export default ListGrid;