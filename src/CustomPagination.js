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

  if (currentPage === 0 || paginationRange.length < 2) {
    return null;
  }

  const onNext = () => {
    onPageChange(currentPage + 1);
  };

  const onPrevious = () => {
    onPageChange(currentPage - 1);
  };

  let lastPage = paginationRange[paginationRange.length - 1];
  return (
    <Pagination>
      <Pagination.Item onClick={onPrevious}>Previous</Pagination.Item>
      {/* <li
        className={classnames("pagination-item", {
          disabled: currentPage === 1,
        })}
        onClick={onPrevious}
      >
        <div className="arrow left" />
      </li> */}
      {paginationRange.map((pageNumber) => {
        if (pageNumber === DOTS) {
          return <Pagination.Item>&#8230;</Pagination.Item>;
        }

        return (
          //   <li
          //     className={classnames("pagination-item", {
          //       selected: pageNumber === currentPage,
          //     })}
          //     onClick={() => onPageChange(pageNumber)}
          //   >
          //     {pageNumber}
          //   </li>
          <Pagination.Item onClick={() => onPageChange(pageNumber)}>
            {pageNumber}
          </Pagination.Item>
        );
      })}
      {/* <li
        className={classnames("pagination-item", {
          disabled: currentPage === lastPage,
        })}
        onClick={onNext}
      >
        <div className="arrow right" />
      </li> */}
      <Pagination.Item>Next</Pagination.Item>
    </Pagination>
  );
}

export default CustomPagination;
