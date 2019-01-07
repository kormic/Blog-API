interface IUnitOfWork {
    beginTransaction();

    query(sql);

    rollback();

    complete();

    escape(input);
}

export default IUnitOfWork;