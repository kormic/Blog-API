interface SetCategoryDTO {
  Post_id: number;
  Category_id: number;
}

export default SetCategoryDTO;

export const SetCategoryComponent = {
  type: 'object',
  properties: {
    Post_id: {
      type: 'number',
      example: '1'
    },
    Category_id: {
      type: 'number',
      example: '1'
    }
  }
};
