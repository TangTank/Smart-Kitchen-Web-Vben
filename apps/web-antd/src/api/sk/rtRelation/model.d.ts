import type { BaseEntity, PageQuery } from '#/api/common';

export interface RtRelationVO {
  /**
   * 主键ID
   */
  id: number | string;

  /**
   * 菜谱ID
   */
  recipeId: number | string;

  /**
   * 标签ID
   */
  tagId: number | string;

  /**
   * 在该菜谱中的显示权重(越小越靠前)
   */
  sortOrder: number;

}

export interface RtRelationForm extends BaseEntity {
  /**
   * 主键ID
   */
  id?: number | string;

  /**
   * 菜谱ID
   */
  recipeId?: number | string;

  /**
   * 标签ID
   */
  tagId?: number | string;

  /**
   * 在该菜谱中的显示权重(越小越靠前)
   */
  sortOrder?: number;

}

export interface RtRelationQuery extends PageQuery {
  /**
   * 菜谱ID
   */
  recipeId?: number | string;

  /**
   * 标签ID
   */
  tagId?: number | string;

  /**
   * 在该菜谱中的显示权重(越小越靠前)
   */
  sortOrder?: number;

}
