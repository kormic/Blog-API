interface AddCategoryDTO {
  Name: string;
  Description: string;
}

export default AddCategoryDTO;

export const AddCategoryComponent = {
  type: 'object',
  properties: {
    Name: {
      type: 'string',
      example: 'Frontend'
    },
    Description: {
      type: 'string',
      example: 'Articles about frontend tecnhologies'
    }
  }
};
