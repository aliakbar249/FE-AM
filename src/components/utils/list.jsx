import React, { Fragment } from 'react';

const List = ({ data, getKey, getItem }) => {
  return (
    <>
      {data.map((item, index) => (
        <Fragment key={getKey(item, index)}>{getItem(item, index)}</Fragment>
      ))}
    </>
  );
};

export default List;
