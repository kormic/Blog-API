import { AddCategoryComponent } from '@dtos/Category/AddCategoryDTO';
import { SetCategoryComponent } from '@dtos/Category/SetCategoryDTO';

const getPostCategories = {
  '/categories': {
    get: {
      tags: ['Categories'],
      description: 'Returns all the categories',
      operationId: 'getPostCategories',
      responses: {
        200: {
          description: 'Get all categories',
          content: {
            'application/json': {
              schema: {
                type: 'array',
                $ref: '#/components/AddCategory'
              }
            }
          }
        }
      }
    }
  }
};

const addCategory = {
  '/add': {
    post: {
      security: [
        {
          bearerAuth: []
        }
      ],
      tags: ['Categories'],
      description: 'Add a category',
      operationId: 'addCategory',
      consumes: ['application/json'],
      responses: {
        200: {
          description: 'Add a category',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  success: {
                    type: 'boolean',
                    example: true
                  },
                  msg: {
                    type: 'string',
                    example: 'Category added'
                  }
                }
              }
            }
          }
        }
      },
      requestBody: {
        content: {
          'application/json': {
            schema: {
              $ref: '#components/AddCategory'
            }
          }
        }
      }
    }
  }
};

const setCategoryToPost = {
  '/setToPost': {
    get: {
      security: [
        {
          bearerAuth: []
        }
      ],
      tags: ['Categories'],
      description: 'Set the category of a post',
      operationId: 'setCategoryToPost',
      responses: {
        200: {
          description: 'Set the category of a post',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  success: {
                    type: 'boolean',
                    example: true
                  },
                  msg: {
                    type: 'string',
                    example: 'Post Category Set'
                  }
                }
              }
            }
          }
        }
      },
      requestBody: {
        content: {
          'application/json': {
            schema: {
              $ref: '#/components/SetCategory'
            }
          }
        }
      }
    }
  }
};

export const CategoryPaths = {
  ...getPostCategories,
  ...addCategory,
  ...setCategoryToPost
};

export const CategoryComponents = {
  AddCategory: AddCategoryComponent,
  SetCategory: SetCategoryComponent
};
