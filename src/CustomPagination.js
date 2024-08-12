import React from "react";
import { usePagination, DOTS } from "./usePagination";
import { Pagination } from "react-bootstrap";
import { useTranslation } from "react-i18next";

function CustomPagination(props) {
  const {
    onPageChange,
    totalCount,
    siblingCount = 1,
    currentPage,
    pageSize,
  } = props;
  const {t:translate} = useTranslation()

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
      <Pagination.Item onClick={onPrevious} disabled={currentPage === 1}>
        {translate("Previous")}
      </Pagination.Item>
      {paginationRange?.map((pageNumber, index) => {
        if (pageNumber === DOTS) {
          return <Pagination.Item key={index}>&#8230;</Pagination.Item>;
        }

        return (
          <Pagination.Item
            key={index}
            onClick={() => onPageChange(pageNumber)}
            active={currentPage === pageNumber}
          >
            {pageNumber}
          </Pagination.Item>
        );
      })}
      <Pagination.Item
        onClick={onNext}
        disabled={currentPage === paginationRange?.at(-1)}
      >
        {translate("Next")}
      </Pagination.Item>
    </Pagination>
  );
}

export default CustomPagination;
