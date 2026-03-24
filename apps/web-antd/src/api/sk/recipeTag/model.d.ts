import type { BaseEntity } from '#/api/common';

export interface RecipeTagVO {
  /**
   * 父标签ID(0为顶级)
   */
  parentId: number | string;

  /**
   * 标签名称
   */
  tagName: string;

  /**
   * 显示顺序
   */
  sortNum: number;

  /**
   * 状态(0正常 1停用)
   */
  status: string;

  /**
   * 备注
   */
  remark: string;

  /**
   * 子对象
   */
  children: RecipeTagVO[];
}

export interface RecipeTagForm extends BaseEntity {
  /**
   * 标签ID
   */
  tagId?: number | string;

  /**
   * 父标签ID(0为顶级)
   */
  parentId?: number | string;

  /**
   * 标签名称
   */
  tagName?: string;

  /**
   * 显示顺序
   */
  sortNum?: number;

  /**
   * 状态(0正常 1停用)
   */
  status?: string;

  /**
   * 备注
   */
  remark?: string;

}

export interface RecipeTagQuery {
  /**
   * 父标签ID(0为顶级)
   */
  parentId?: number | string;

  /**
   * 标签名称
   */
  tagName?: string;

  /**
   * 显示顺序
   */
  sortNum?: number;

  /**
   * 状态(0正常 1停用)
   */
  status?: string;

}
