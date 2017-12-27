interface IUnitOfWork {
    beginTransaction();

    query(sql);

    rollback();

    complete();
}

export default IUnitOfWork;