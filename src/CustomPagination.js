import React from "react";
import classnames from "classnames";
import { usePagination, DOTS } from "./usePagination";
import { Pagination } from "react-bootstrap";

function CustomPagination(props) {
  const {
    onPageChange,
    totalCount,
    siblingCount = 1,
    currentPage,
    pageSize,
    className,
  } = props;

  const paginationRange = usePagination({
    currentPage,
    totalCount,
    siblingCount,
    pageSize,
  });

  if (currentPage === 0 || paginationRange?.length < 2) {
    return null;
  }

  const onNext = () => {
    onPageChange(currentPage + 1);
  };

  const onPrevious = () => {
    onPageChange(currentPage - 1);
  };

  return (
    <Pagination>
      <Pagination.Item onClick={onPrevious} disabled={currentPage==1}>Previous</Pagination.Item>
      {paginationRange?.map((pageNumber) => {
        if (pageNumber === DOTS) {
          return <Pagination.Item>&#8230;</Pagination.Item>;
        }

        return (
          <Pagination.Item onClick={() => onPageChange(pageNumber)} active={currentPage==pageNumber}>
            {pageNumber}
          </Pagination.Item>
        );
      })}
      <Pagination.Item onClick={onNext} disabled={currentPage==paginationRange?.length}>Next</Pagination.Item>
    </Pagination>
  );
}


export default CustomPagination;
